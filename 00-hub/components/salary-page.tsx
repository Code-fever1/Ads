import Link from "next/link";
import type { ReactNode } from "react";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/chrome";
import { isPastReview, type FigureSet } from "@/lib/figures";
import { longDate, money } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";

export type SalaryPageData = {
  path: string;
  currency: "GBP" | "USD" | "AUD";
  h1: string;
  /** The answer in one or two sentences. */
  answer: string;
  /** Yearly amounts: pay first, deductions negative, take-home last. */
  lines: { label: string; yearly: number }[];
  hoursAYear: number;
  assumptions: string;
  bandsTitle: string;
  bands: { label: string; amount: number; tax: number }[];
  variants: { label: string; takeHome: number }[];
  states?: { title: string; rows: { name: string; year: string; tax: number; takeHome: number }[]; note: string };
  facts: string[];
  nearby: { label: string; href: string; takeHome: number; current: boolean }[];
  faqs: { q: string; a: string }[];
  calculator: ReactNode;
  figures: FigureSet[];
};

const PERIODS = [
  { label: "Year", per: 1 },
  { label: "Month", per: 12 },
  { label: "Week", per: 52 },
  { label: "Day", per: 260 },
];

export function SalaryPage(data: SalaryPageData) {
  const m = (v: number, decimals = 0) => money(v, data.currency, decimals);
  const takeHome = data.lines[data.lines.length - 1].yearly;
  const periods = [...PERIODS, { label: "Hour", per: data.hoursAYear }];
  const pending = data.figures.filter((f) => isPastReview(f));

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Pay after tax", path: "/salary" },
          { name: data.h1, path: data.path },
        ])}
      />
      <JsonLd data={faqJsonLd(data.faqs)} />

      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/salary">Pay after tax</Link>{" "}
        <span aria-hidden>›</span> <span>{data.h1}</span>
      </nav>

      <header className="tool-head">
        <h1>{data.h1}</h1>
        <p className="lede">{data.answer}</p>
        <p className="meta-line">{data.assumptions}</p>
      </header>

      {pending.length ? (
        <p className="notice" role="status">
          New figures for {pending.map((p) => p.label).join(" and ")} may now apply. We&apos;re checking the
          official sources and will update this page.
        </p>
      ) : null}

      <div className="stat-row">
        <div className="result-card primary">
          <span className="result-label">Take-home a month</span>
          <span className="result-value">{m(takeHome / 12)}</span>
        </div>
        <div className="result-card">
          <span className="result-label">A year</span>
          <span className="result-value">{m(takeHome)}</span>
        </div>
        <div className="result-card">
          <span className="result-label">A week</span>
          <span className="result-value">{m(takeHome / 52)}</span>
        </div>
      </div>

      <section aria-labelledby="breakdown">
        <h2 id="breakdown">Full breakdown</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col"></th>
                {periods.map((p) => (
                  <th key={p.label} scope="col">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.lines.map((line, i) => (
                <tr key={line.label} className={i === data.lines.length - 1 ? "total" : ""}>
                  <td>{line.label}</td>
                  {periods.map((p) => (
                    <td key={p.label}>{m(line.yearly / p.per, 2)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="bands">
        <h2 id="bands">{data.bandsTitle}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Band</th>
                <th scope="col">Pay in this band</th>
                <th scope="col">Tax</th>
              </tr>
            </thead>
            <tbody>
              {data.bands.map((band) => (
                <tr key={band.label}>
                  <td>{band.label}</td>
                  <td>{m(band.amount)}</td>
                  <td>{m(band.tax)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="facts">
          {data.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>

      <AdSlot name="salary-mid" />

      <section aria-labelledby="variants">
        <h2 id="variants">How your situation changes it</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Situation</th>
                <th scope="col">A month</th>
                <th scope="col">A year</th>
                <th scope="col">Difference a month</th>
              </tr>
            </thead>
            <tbody>
              {data.variants.map((v) => {
                const diff = (v.takeHome - takeHome) / 12;
                return (
                  <tr key={v.label}>
                    <td>{v.label}</td>
                    <td>{m(v.takeHome / 12)}</td>
                    <td>{m(v.takeHome)}</td>
                    <td>{`${diff > 0 ? "+" : ""}${m(diff)}`}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {data.states ? (
        <section aria-labelledby="states">
          <h2 id="states">{data.states.title}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">State</th>
                  <th scope="col">Take-home a month</th>
                  <th scope="col">State tax a year</th>
                  <th scope="col">Rules for</th>
                </tr>
              </thead>
              <tbody>
                {data.states.rows.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{m(row.takeHome / 12)}</td>
                    <td>{m(row.tax)}</td>
                    <td>{row.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">{data.states.note}</p>
        </section>
      ) : null}

      <section aria-labelledby="adjust">
        <h2 id="adjust">Adjust the figures</h2>
        <div className="tool-box">{data.calculator}</div>
      </section>

      <section aria-labelledby="nearby">
        <h2 id="nearby">Compare nearby pay</h2>
        <ul className="link-grid">
          {data.nearby.map((n) => (
            <li key={n.href}>
              {n.current ? (
                <span className="link-card current">
                  <strong>{n.label}</strong>
                  <span>{m(n.takeHome / 12)} a month</span>
                </span>
              ) : (
                <Link href={n.href} className="link-card">
                  <strong>{n.label}</strong>
                  <span>{m(n.takeHome / 12)} a month</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Common questions</h2>
        {data.faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Sources and checks</h2>
        {data.figures.map((f) => (
          <div key={f.label} className="source-set">
            <p>
              <strong>{f.label}.</strong> Checked <time dateTime={f.checkedOn}>{longDate(f.checkedOn)}</time>.
            </p>
            <ul>
              {f.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="nofollow noopener" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="small">
          Results are estimates for planning, not tax or financial advice. Your payslip or tax office has the final
          figure.
        </p>
      </section>
    </main>
  );
}
