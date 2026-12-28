import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { WeekNumber } from "@/components/week-number";
import { addDays, isoDate, isoWeek, utc } from "@/lib/dates";
import { today } from "@/lib/events";
import { longDate } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export function generateMetadata() {
  const { year, week } = isoWeek(today());
  return pageMeta({
    title: `What Week Is It? Week Number ${week} of ${year}`,
    description: `This is ISO week ${week} of ${year}. See the current week number and the start date of every week this year.`,
    path: "/week-number",
  });
}

export default function Page() {
  const now = today();
  const { year } = isoWeek(now);
  // Week 1 is the week holding 4 January.
  const jan4 = utc(year, 1, 4);
  const first = addDays(jan4, -((jan4.getUTCDay() + 6) % 7));
  const weeks = Array.from({ length: isoWeek(utc(year, 12, 28)).week }, (_, i) => addDays(first, i * 7));

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Week number", path: "/week-number" },
        ])}
      />
      <header className="tool-head">
        <h1>What week is it?</h1>
        <p className="lede">
          Week numbers follow ISO 8601: weeks start on Monday and week 1 holds the first Thursday of the year.
        </p>
      </header>

      <WeekNumber serverDate={isoDate(now)} />

      <h2>All weeks of {year}</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Week</th>
              <th scope="col">Monday</th>
              <th scope="col">Sunday</th>
            </tr>
          </thead>
          <tbody>
            {weeks.map((monday, i) => (
              <tr key={i} className={isoWeek(now).week === i + 1 ? "total" : ""}>
                <td>Week {i + 1}</td>
                <td>{longDate(isoDate(monday))}</td>
                <td>{longDate(isoDate(addDays(monday, 6)))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        To count days between two dates, use the <Link href="/tools/date-calculator">date calculator</Link>.
      </p>
    </main>
  );
}
