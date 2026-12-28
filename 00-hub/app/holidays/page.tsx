import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { countries, holidayYears, type CountryKey } from "@/lib/holidays";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Public Holidays: UK, US, Canada and Australia",
  description: "UK bank holidays, US federal holidays and public holidays in Canada and Australia, with calendar downloads.",
  path: "/holidays",
});

export default function HolidaysIndex() {
  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Holidays", path: "/holidays" },
        ])}
      />
      <header className="tool-head">
        <h1>Public holidays</h1>
        <p className="lede">
          Dates and calendar downloads by country and year. To count the days between two dates, use the{" "}
          <Link href="/tools/date-calculator">date calculator</Link>.
        </p>
      </header>
      {(Object.keys(countries) as CountryKey[]).map((c) => (
        <section key={c} aria-label={countries[c].heading}>
          <h2>{countries[c].heading}</h2>
          <ul className="link-grid">
            {holidayYears.map((year) => (
              <li key={year}>
                <Link href={`/holidays/${c}/${year}`} className="link-card">
                  <strong>{`${countries[c].name} ${year}`}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
