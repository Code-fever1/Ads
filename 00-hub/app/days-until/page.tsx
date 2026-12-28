import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { daysBetween, isoDate, weekday } from "@/lib/dates";
import { events, nextDate, today } from "@/lib/events";
import { longDate } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Countdowns: Days Until Christmas, Easter and More",
  description:
    "How many days are left until Christmas, New Year, Easter, Halloween, Thanksgiving and other dates, with the day of the week each falls on.",
  path: "/days-until",
});

export default function CountdownIndex() {
  const now = today();
  const rows = events
    .map((e) => ({ e, date: nextDate(e, now) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Countdowns", path: "/days-until" },
        ])}
      />
      <header className="tool-head">
        <h1>Countdowns</h1>
        <p className="lede">
          The next dates people count down to, soonest first. For any other date, use the{" "}
          <Link href="/tools/date-calculator">date calculator</Link>.
        </p>
      </header>
      <ul className="link-grid">
        {rows.map(({ e, date }) => (
          <li key={e.slug}>
            <Link href={`/days-until/${e.slug}`} className="link-card">
              <strong>{e.name.replace(/^the /, "")}</strong>
              <span>
                {daysBetween(now, date)} days · {weekday(date)}, {longDate(isoDate(date))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
