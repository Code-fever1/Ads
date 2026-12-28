import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { money } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { ukOccupations, ukOccupationSource, ukOccupationsYear } from "@/lib/uk-occupations";

export const metadata = pageMeta({
  title: `UK Salaries by Job (${ukOccupationsYear})`,
  description: `Median full-time pay for nurses, teachers, software developers, electricians and other UK jobs, from ONS figures for ${ukOccupationsYear}.`,
  path: "/salary/uk/jobs",
});

export default function UkOccupationIndex() {
  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Pay after tax", path: "/salary" },
          { name: "UK pay by job", path: "/salary/uk/jobs" },
        ])}
      />
      <header className="tool-head">
        <h1>UK pay by job</h1>
        <p className="lede">
          Median full-time pay a year, highest first. Open a job for the range and the take-home after tax.
        </p>
      </header>
      <ul className="link-grid">
        {ukOccupations.map((o) => (
          <li key={o.slug}>
            <Link href={`/salary/uk/jobs/${o.slug}`} className="link-card">
              <strong>{o.name}</strong>
              <span>{money(o.median, "GBP", 0)} median</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="small">
        Source:{" "}
        <a href={ukOccupationSource.url} rel="nofollow noopener" target="_blank">
          {ukOccupationSource.label}
        </a>
        .
      </p>
    </main>
  );
}
