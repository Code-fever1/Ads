import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { uk2026 } from "@/lib/figures";
import { longDate, money } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { ukTakeHome } from "@/lib/pay";
import { salarySlug, ukSalaries } from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";
import {
  ukOccupations,
  ukOccupationsCheckedOn,
  ukOccupationSource,
  ukOccupationsRelease,
  ukOccupationsYear,
} from "@/lib/uk-occupations";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return ukOccupations.map((o) => ({ job: o.slug }));
}

type Props = { params: Promise<{ job: string }> };

const gbp = (v: number, decimals = 0) => money(v, "GBP", decimals);

function monthlyNet(gross: number, scotland = false) {
  return (
    ukTakeHome({ gross, scotland, pensionPct: 0, salarySacrifice: false, plan: "none", postgrad: false }).takeHome / 12
  );
}

async function load(params: Props["params"]) {
  const { job } = await params;
  const index = ukOccupations.findIndex((o) => o.slug === job);
  if (index < 0) notFound();
  return { occupation: ukOccupations[index], rank: index + 1 };
}

/** "IT manager" keeps its capitals; "Nurse" becomes "nurse". */
const inSentence = (name: string) => (name.startsWith("IT ") ? name : name.charAt(0).toLowerCase() + name.slice(1));

export async function generateMetadata({ params }: Props) {
  const { occupation } = await load(params);
  return pageMeta({
    title: `${occupation.name} Salary UK ${ukOccupationsYear}: ${gbp(occupation.median)} Median`,
    description: `Median full-time ${inSentence(occupation.name)} pay is ${gbp(occupation.median)} a year (ONS ${ukOccupationsYear}). See the range and the monthly take-home after tax.`,
    path: `/salary/uk/jobs/${occupation.slug}`,
  });
}

export default async function UkOccupationPage({ params }: Props) {
  const { occupation, rank } = await load(params);
  const { median } = occupation;
  const lower = inSentence(occupation.name);
  const rows = (
    [
      ["Lowest 10% earn under", occupation.p10],
      ["Lower quarter", occupation.p25],
      ["Median (middle)", median],
      ["Upper quarter", occupation.p75],
      ["Top 10% earn over", occupation.p90],
    ] as [string, number | null][]
  ).filter((row): row is [string, number] => row[1] !== null);
  const closest = ukSalaries.reduce((a, b) => (Math.abs(b - median) < Math.abs(a - median) ? b : a));
  const faqs = [
    {
      q: `What is the average ${lower} salary in the UK?`,
      a: `The median for full-time employees was ${gbp(median)} a year in ${ukOccupationsYear}: half earned more and half earned less.`,
    },
    {
      q: `What is ${gbp(median)} a year after tax?`,
      a: `About ${gbp(monthlyNet(median))} a month in England, Wales and Northern Ireland, or ${gbp(monthlyNet(median, true))} in Scotland, after Income Tax and National Insurance in ${uk2026.year}.`,
    },
  ];

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Pay after tax", path: "/salary" },
          { name: "UK pay by job", path: "/salary/uk/jobs" },
          { name: occupation.name, path: `/salary/uk/jobs/${occupation.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/salary">Pay after tax</Link>{" "}
        <span aria-hidden>›</span> <Link href="/salary/uk/jobs">UK pay by job</Link>
      </nav>

      <header className="tool-head">
        <h1>{occupation.name} salary in the UK</h1>
        <p className="lede">
          The median for full-time work was {gbp(median)} a year in {ukOccupationsYear}, about{" "}
          {gbp(monthlyNet(median))} a month after tax. That is number {rank} of {ukOccupations.length} jobs listed
          here.
        </p>
      </header>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Pay level</th>
              <th scope="col">A year</th>
              <th scope="col">Take-home a month</th>
              <th scope="col">In Scotland</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className={label.startsWith("Median") ? "total" : ""}>
                <td>{label}</td>
                <td>{gbp(value)}</td>
                <td>{gbp(monthlyNet(value))}</td>
                <td>{gbp(monthlyNet(value, true))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">
        Gross annual pay of full-time employees who had been in the job for a year or more, so self-employed people
        are not counted. ONS {ukOccupationsRelease} figures. Where ONS holds back an estimate as too uncertain, the
        row is left out. Take-home uses {uk2026.year} rates with no pension contribution or student loan.
      </p>

      <p>
        See <Link href={`/salary/uk/${salarySlug(closest)}`}>{gbp(closest)} after tax</Link> in full, or{" "}
        <Link href="/tools/uk-take-home-pay-calculator">work out your own pay</Link>.
      </p>

      <section className="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Common questions</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <h2>Pay in other jobs</h2>
      <ul className="link-grid">
        {ukOccupations
          .filter((o) => o.slug !== occupation.slug)
          .map((o) => (
            <li key={o.slug}>
              <Link href={`/salary/uk/jobs/${o.slug}`} className="link-card">
                <strong>{o.name}</strong>
                <span>{gbp(o.median)} median</span>
              </Link>
            </li>
          ))}
      </ul>

      <section className="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Source</h2>
        <p>
          <a href={ukOccupationSource.url} rel="nofollow noopener" target="_blank">
            {ukOccupationSource.label}
          </a>
          , occupation code {occupation.soc}. Checked{" "}
          <time dateTime={ukOccupationsCheckedOn}>{longDate(ukOccupationsCheckedOn)}</time>.
        </p>
      </section>
    </main>
  );
}
