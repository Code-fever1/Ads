import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { isoDate, parseDate, weekday } from "@/lib/dates";
import { today } from "@/lib/events";
import { longDate } from "@/lib/format";
import {
  calendarFiles,
  countries,
  filesFor,
  holidaysCheckedOn,
  holidaysFor,
  holidayYears,
  whereLabel,
  type CountryKey,
} from "@/lib/holidays";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

// Re-rendered daily so "next holiday" stays right.
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(countries) as CountryKey[]).flatMap((country) => holidayYears.map((year) => ({ country, year })));
}

type Props = { params: Promise<{ country: string; year: string }> };

async function load(params: Props["params"]) {
  const { country, year } = await params;
  if (!(country in countries) || !holidayYears.includes(year)) notFound();
  const key = country as CountryKey;
  return { key, year, info: countries[key], list: holidaysFor(key, year) };
}

export async function generateMetadata({ params }: Props) {
  const { key, year, info } = await load(params);
  return pageMeta({
    title: `${info.heading} ${year}: All Dates`,
    description: `${info.heading} ${year}: every date with its day of the week, the long weekends and a free calendar download.`,
    path: `/holidays/${key}/${year}`,
  });
}

export default async function Page({ params }: Props) {
  const { key, year, info, list } = await load(params);
  const nationwide = list.filter((h) => whereLabel(key, h) === info.everywhere);
  const todayIso = isoDate(today());
  const next = list.find((h) => h.date >= todayIso);
  const longWeekends = list.filter((h) => [1, 5].includes(parseDate(h.date).getUTCDay()));
  const faqs = [
    {
      q: `How many ${info.heading.replace(/^(UK|US|Canada|Australia) /, "")} are there in ${year}?`,
      a: `${nationwide.length} apply everywhere in ${info.name === "UK" || info.name === "US" ? "the " : ""}${info.name}. ${list.length - nationwide.length > 0 ? `${list.length - nationwide.length} more apply in some regions only.` : ""}`.trim(),
    },
    ...(longWeekends.length
      ? [
          {
            q: `Which ${year} holidays make a long weekend?`,
            a: longWeekends.map((h) => `${h.name} (${longDate(h.date)})`).join(", ") + ".",
          },
        ]
      : []),
  ];

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Holidays", path: "/holidays" },
          { name: `${info.heading} ${year}`, path: `/holidays/${key}/${year}` },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/holidays">Holidays</Link>{" "}
        <span aria-hidden>›</span> <span>{`${info.name} ${year}`}</span>
      </nav>

      <header className="tool-head">
        <h1>
          {info.heading} {year}
        </h1>
        <p className="lede">
          {next
            ? `The next one is ${next.name} on ${weekday(parseDate(next.date))}, ${longDate(next.date)}.`
            : `All of the ${year} dates have passed.`}{" "}
          {info.note}
        </p>
      </header>

      <p className="downloads">
        {filesFor(key).map((file) => (
          <a key={file} href={`/holidays/${key}/${year}/${file}`} className="btn-ghost">
            {key === "uk" && file === "calendar.ics" ? "England and Wales calendar" : calendarFiles[file].label}
          </a>
        ))}
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Day</th>
              <th scope="col">Holiday</th>
              <th scope="col">Where</th>
            </tr>
          </thead>
          <tbody>
            {list.map((h) => (
              <tr key={`${h.date}-${h.name}-${h.regions?.join()}`}>
                <td>{longDate(h.date)}</td>
                <td>{weekday(parseDate(h.date))}</td>
                <td>{h.name}</td>
                <td className="wrap-cell">{whereLabel(key, h)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
        <h2 id="more">Other years and countries</h2>
        <ul className="link-grid">
          {(Object.keys(countries) as CountryKey[]).flatMap((c) =>
            holidayYears
              .filter((y) => !(c === key && y === year))
              .filter((y) => c === key || y === year)
              .map((y) => (
                <li key={`${c}-${y}`}>
                  <Link href={`/holidays/${c}/${y}`} className="link-card">
                    <strong>{`${countries[c].name} ${y}`}</strong>
                  </Link>
                </li>
              )),
          )}
        </ul>
      </section>

      <section className="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Source</h2>
        <p>
          <a href={info.source.url} rel="nofollow noopener" target="_blank">
            {info.source.label}
          </a>
          . Checked <time dateTime={holidaysCheckedOn}>{longDate(holidaysCheckedOn)}</time>. Governments can add or
          move holidays, so confirm before you book.
        </p>
      </section>
    </main>
  );
}
