import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { Countdown } from "@/components/countdown";
import { daysBetween, isoDate, weekday, workdaysBetween } from "@/lib/dates";
import { events, nextDate, today } from "@/lib/events";
import { longDate } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((e) => ({ event: e.slug }));
}

type Props = { params: Promise<{ event: string }> };

async function load(params: Props["params"]) {
  const { event: slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();
  const now = today();
  const next = nextDate(event, now);
  return { event, now, next, year: next.getUTCFullYear(), days: daysBetween(now, next) };
}

export async function generateMetadata({ params }: Props) {
  const { event, next, year } = await load(params);
  const title = event.name.replace(/^the /, "");
  return pageMeta({
    title: `How Many Days Until ${title} ${year}? Live Countdown`,
    description: `${title} ${year} is on ${weekday(next)}, ${longDate(isoDate(next))}. See the days left, the working days before it and the dates for the next five years.`,
    path: `/days-until/${event.slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { event, now, next, year, days } = await load(params);
  const title = event.name.replace(/^the /, "");
  const upcoming = [0, 1, 2, 3, 4].map((i) => event.date(year + i));
  const faqs = [
    { q: `When is ${event.name} ${year}?`, a: `${weekday(next)}, ${longDate(isoDate(next))}.` },
    {
      q: `When is ${event.name} ${year + 1}?`,
      a: `${weekday(upcoming[1])}, ${longDate(isoDate(upcoming[1]))}.`,
    },
    { q: `How is the date of ${event.name} decided?`, a: event.rule },
  ];
  const others = events
    .filter((e) => e.slug !== event.slug)
    .map((e) => ({ e, days: daysBetween(now, nextDate(e, now)) }))
    .sort((a, b) => a.days - b.days)
    .slice(0, 6);

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Countdowns", path: "/days-until" },
          { name: title, path: `/days-until/${event.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/days-until">Countdowns</Link>{" "}
        <span aria-hidden>›</span> <span>{title}</span>
      </nav>

      <header className="tool-head">
        <h1>How many days until {event.name}?</h1>
        <p className="lede">
          {title} {year} is on {weekday(next)}, {longDate(isoDate(next))}. {event.where}.
        </p>
      </header>

      <Countdown name={event.name} dates={upcoming.map(isoDate)} serverDate={isoDate(now)} />

      <section aria-labelledby="left">
        <h2 id="left">Time left</h2>
        <ul className="facts">
          <li>
            {Math.floor(days / 7)} weeks and {days % 7} days
          </li>
          <li>{workdaysBetween(now, next)} weekdays (Monday to Friday, before any public holidays)</li>
          <li>{days - workdaysBetween(now, next)} weekend days</li>
        </ul>
        <p className="small">Counted from {longDate(isoDate(now))}. The large number above uses your own date.</p>
      </section>

      <section aria-labelledby="years">
        <h2 id="years">{title} dates for the next five years</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Date</th>
                <th scope="col">Day</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map((d) => (
                <tr key={d.getUTCFullYear()}>
                  <td>{d.getUTCFullYear()}</td>
                  <td>{longDate(isoDate(d))}</td>
                  <td>{weekday(d)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{event.rule}</p>
      </section>

      <section className="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Common questions</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section aria-labelledby="more">
        <h2 id="more">Coming up next</h2>
        <ul className="link-grid">
          {others.map(({ e, days: left }) => (
            <li key={e.slug}>
              <Link href={`/days-until/${e.slug}`} className="link-card">
                <strong>{e.name.replace(/^the /, "")}</strong>
                <span>in {left} days</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
