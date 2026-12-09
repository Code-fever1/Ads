import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { getPage, pages } from "@/data/pages";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return pageMeta({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    type: "article",
    publishedTime: site.updated,
    modifiedTime: site.updated,
  });
}

export default async function DeskPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  return (
    <main>
      <JsonLd
        data={articleJsonLd({
          title: page.h1,
          description: page.description,
          path: `/${page.slug}`,
          date: site.updated,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.title, path: `/${page.slug}` },
        ])}
      />
      {page.faqs ? <JsonLd data={faqJsonLd(page.faqs)} /> : null}
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>{page.title}</li>
        </ol>
      </nav>
      <p className="kicker">{page.kicker}</p>
      <h1>{page.h1}</h1>
      <p className="lede">{page.description}</p>
      <p className="dated">
        Updated <time dateTime={site.updated}>9 Dec 2026</time>. Lotbook is not the operator.
      </p>
      <article className="prose">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        {page.terms ? (
          <table className="terms">
            <thead>
              <tr>
                <th>Term</th>
                <th>Meaning on this desk</th>
              </tr>
            </thead>
            <tbody>
              {page.terms.map((entry) => (
                <tr key={entry.term}>
                  <td>{entry.term}</td>
                  <td>{entry.definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        {page.faqs ? (
          <div className="faq">
            <h2>Questions people ask</h2>
            {page.faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        ) : null}
      </article>
    </main>
  );
}
