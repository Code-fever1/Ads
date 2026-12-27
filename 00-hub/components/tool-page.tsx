import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/chrome";
import { AdSlot } from "@/components/ad-slot";
import { isPastReview, type FigureSet } from "@/lib/figures";
import { longDate } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, toolJsonLd } from "@/lib/jsonld";
import { categories, getTool, relatedTools } from "@/lib/tools";

export type Faq = { q: string; a: string };

/**
 * Shared layout for every tool page: answer-first heading, the tool itself,
 * an original guide, FAQ, sources with checked dates, and related tools.
 */
export function ToolPage({
  slug,
  lede,
  tool,
  guide,
  faqs,
  figures = [],
}: {
  slug: string;
  lede: ReactNode;
  tool: ReactNode;
  guide: ReactNode;
  faqs: Faq[];
  figures?: FigureSet[];
}) {
  const entry = getTool(slug);
  const category = categories[entry.category];
  const related = relatedTools(slug);
  const pending = figures.filter((f) => isPastReview(f));

  return (
    <main className="tool-page">
      <JsonLd data={toolJsonLd(entry)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: entry.name, path: `/tools/${slug}` },
        ])}
      />
      {faqs.length ? <JsonLd data={faqJsonLd(faqs)} /> : null}

      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/tools">Tools</Link>{" "}
        <span aria-hidden>›</span> <span>{category.label}</span>
      </nav>

      <header className="tool-head">
        <h1>{entry.name}</h1>
        <p className="lede">{lede}</p>
        <p className="meta-line">
          Free, no sign-up.{" "}
          <time dateTime={entry.updated}>Updated {longDate(entry.updated)}</time>
        </p>
      </header>

      {pending.length ? (
        <p className="notice" role="status">
          New figures for {pending.map((p) => p.label).join(" and ")} may now apply. We&apos;re checking the
          official sources and will update this page.
        </p>
      ) : null}

      <section className="tool-box" aria-label={entry.name}>
        {tool}
      </section>

      <AdSlot name={`${slug}-below-tool`} />

      <article className="guide">{guide}</article>

      {faqs.length ? (
        <section className="faq" aria-labelledby="faq-heading">
          <h2 id="faq-heading">Common questions</h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      ) : null}

      {figures.length ? (
        <section className="sources" aria-labelledby="sources-heading">
          <h2 id="sources-heading">Sources and checks</h2>
          {figures.map((f) => (
            <div key={f.label} className="source-set">
              <p>
                <strong>{f.label}.</strong> Checked{" "}
                <time dateTime={f.checkedOn}>{longDate(f.checkedOn)}</time>.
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
            Results are estimates for planning. They are not tax, legal or financial advice. Your payslip,
            lender or tax office has the final figure.
          </p>
        </section>
      ) : null}

      <section className="related" aria-labelledby="related-heading">
        <h2 id="related-heading">Related tools</h2>
        <ul className="tool-grid compact">
          {related.map((t) => (
            <li key={t.slug}>
              <Link href={`/tools/${t.slug}`} className="tool-card">
                <span className="tool-card-name">{t.name}</span>
                <span className="tool-card-short">{t.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
