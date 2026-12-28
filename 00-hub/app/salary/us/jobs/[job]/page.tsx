import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { currentUsYear } from "@/lib/figures";
import { longDate, money } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { occupations, occupationsCheckedOn, occupationSource, occupationsYear } from "@/lib/occupations";
import { usTakeHome } from "@/lib/pay";
import { salarySlug, usSalaries } from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return occupations.map((o) => ({ job: o.slug }));
}

type Props = { params: Promise<{ job: string }> };

const usd = (v: number, decimals = 0) => money(v, "USD", decimals);

function monthlyNet(gross: number) {
  return usTakeHome({ year: currentUsYear().year, gross, status: "single", pretaxPct: 0, statePct: 0 }).net / 12;
}

async function load(params: Props["params"]) {
  const { job } = await params;
  const index = occupations.findIndex((o) => o.slug === job);
  const occupation = occupations[index];
  if (!occupation?.median) notFound();
  return { occupation, median: occupation.median, rank: index + 1 };
}

export async function generateMetadata({ params }: Props) {
  const { occupation, median } = await load(params);
  return pageMeta({
    title: `${occupation.name} Salary (US): ${usd(median)} Median`,
    description: `Median ${occupation.name.toLowerCase()} pay was ${usd(median)} a year (BLS, May ${occupationsYear}). See the low and high end and the take-home after federal tax.`,
    path: `/salary/us/jobs/${occupation.slug}`,
  });
}

export default async function OccupationPage({ params }: Props) {
  const { occupation, median, rank } = await load(params);
  const year = currentUsYear().year;
  const lower = occupation.name.charAt(0) === "I" ? occupation.name : occupation.name.toLowerCase();
  const rows = (
    [
      ["Lowest 10% earn under", occupation.p10],
      ["Lower quarter", occupation.p25],
      ["Median (middle)", occupation.median],
      ["Upper quarter", occupation.p75],
      ["Top 10% earn over", occupation.p90],
    ] as [string, number | null][]
  ).filter((row): row is [string, number] => row[1] !== null);
  const closest = usSalaries.reduce((a, b) => (Math.abs(b - median) < Math.abs(a - median) ? b : a));
  const faqs = [
    {
      q: `What is the average ${lower} salary in the US?`,
      a: `The median was ${usd(median)} a year in May ${occupationsYear}: half earned more and half earned less.`,
    },
    ...(occupation.p10 && occupation.p90
      ? [
          {
            q: `How much do entry-level and senior ${lower}s earn?`,
            a: `The lowest-paid tenth earned under ${usd(occupation.p10)} and the highest-paid tenth over ${usd(occupation.p90)}. These are pay levels, not years of experience.`,
          },
        ]
      : []),
    {
      q: `What is ${usd(median)} a year after tax?`,
      a: `About ${usd(monthlyNet(median))} a month after federal income tax, Social Security and Medicare for a single filer in ${year}, before state tax.`,
    },
  ];

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Pay after tax", path: "/salary" },
          { name: "Jobs", path: "/salary/us/jobs" },
          { name: occupation.name, path: `/salary/us/jobs/${occupation.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/salary">Pay after tax</Link>{" "}
        <span aria-hidden>›</span> <Link href="/salary/us/jobs">US pay by job</Link>
      </nav>

      <header className="tool-head">
        <h1>{occupation.name} salary in the US</h1>
        <p className="lede">
          The median was {usd(median)} a year in May {occupationsYear}, about {usd(monthlyNet(median))} a month after
          federal taxes. That is number {rank} of {occupations.length} jobs listed here.
        </p>
      </header>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Pay level</th>
              <th scope="col">A year</th>
              <th scope="col">An hour</th>
              <th scope="col">Take-home a month ({year})</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className={value === median ? "total" : ""}>
                <td>{label}</td>
                <td>{usd(value)}</td>
                <td>{usd(value / 2080, 2)}</td>
                <td>{usd(monthlyNet(value))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">
        Wages are national figures for employees, before tax, and exclude self-employed people. Take-home assumes a
        single filer, the standard deduction and no state tax. Hourly figures assume 2,080 hours a year.
      </p>

      <p>
        See <Link href={`/salary/us/${salarySlug(closest)}`}>{usd(closest)} after tax</Link> in full, or{" "}
        <Link href="/tools/us-paycheck-calculator">calculate your own paycheck</Link>.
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
        {occupations
          .filter((o) => o.slug !== occupation.slug)
          .map((o) => (
            <li key={o.slug}>
              <Link href={`/salary/us/jobs/${o.slug}`} className="link-card">
                <strong>{o.name}</strong>
                <span>{usd(o.median ?? 0)} median</span>
              </Link>
            </li>
          ))}
      </ul>

      <section className="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Source</h2>
        <p>
          <a href={occupationSource.url} rel="nofollow noopener" target="_blank">
            {occupationSource.label}
          </a>
          , occupation code {occupation.soc}. Checked{" "}
          <time dateTime={occupationsCheckedOn}>{longDate(occupationsCheckedOn)}</time>.
        </p>
      </section>
    </main>
  );
}
