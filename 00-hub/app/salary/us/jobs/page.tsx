import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { money } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { occupations, occupationSource, occupationsYear } from "@/lib/occupations";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `US Salaries by Job (${occupationsYear})`,
  description: `Median and typical pay range for tech, engineering and other common US jobs, from Bureau of Labor Statistics data for May ${occupationsYear}.`,
  path: "/salary/us/jobs",
});

export default function OccupationIndex() {
  const usd = (v: number) => money(v, "USD", 0);
  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Pay after tax", path: "/salary" },
          { name: "US pay by job", path: "/salary/us/jobs" },
        ])}
      />
      <header className="tool-head">
        <h1>US pay by job</h1>
        <p className="lede">Median yearly pay, highest first. Open a job for the range and the take-home after tax.</p>
      </header>
      <ul className="link-grid">
        {occupations.map((o) => (
          <li key={o.slug}>
            <Link href={`/salary/us/jobs/${o.slug}`} className="link-card">
              <strong>{o.name}</strong>
              <span>{usd(o.median ?? 0)} median</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="small">
        Source:{" "}
        <a href={occupationSource.url} rel="nofollow noopener" target="_blank">
          {occupationSource.label}
        </a>
        .
      </p>
    </main>
  );
}
