import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { Crumbs, Faq } from "@/components/faq";
import { ToolLogo } from "@/components/ToolLogo";
import { alternativesFor, toolsWithAlternatives } from "@/data/tools";
import { currentYear, formatDate, formatEntryPrice } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return toolsWithAlternatives().map((tool) => ({ slug: tool.slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function load(params: Props["params"]) {
  const { slug } = await params;
  const tool = toolsWithAlternatives().find((t) => t.slug === slug);
  if (!tool) notFound();
  return { tool, options: alternativesFor(tool) };
}

export async function generateMetadata({ params }: Props) {
  const { tool, options } = await load(params);
  const names = options.map((o) => o.name).join(", ");
  return pageMeta({
    title: `${tool.name} Alternatives (${currentYear()}): ${options.length} Options With Prices`,
    description: `Alternatives to ${tool.name}: ${names}. Checked prices, what each is best for and when to skip it.`,
    path: `/alternatives/${tool.slug}`,
  });
}

export default async function Alternatives({ params }: Props) {
  const { tool, options } = await load(params);
  const free = options.filter((o) => o.hasFreeTier);
  const faqs = [
    {
      question: `Is there a free alternative to ${tool.name}?`,
      answer: free.length
        ? `${free.map((o) => o.name).join(", ")} ${free.length === 1 ? "has" : "have"} a free tier. Limits are on each tool's page.`
        : `None of the alternatives listed here has a free tier we could confirm.`,
    },
    {
      question: `Why would someone leave ${tool.name}?`,
      answer: `The main reason to skip it: ${tool.skipIf.replace(/\.$/, "")}.`,
    },
  ];

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: tool.name, path: `/tools/${tool.slug}` },
          { name: "Alternatives", path: `/alternatives/${tool.slug}` },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          `${tool.name} alternatives`,
          `/alternatives/${tool.slug}`,
          options.map((o) => ({ name: o.name, path: `/tools/${o.slug}` })),
        )}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Crumbs
        items={[
          { name: "Home", href: "/" },
          { name: tool.name, href: `/tools/${tool.slug}` },
          { name: "Alternatives", href: `/alternatives/${tool.slug}` },
        ]}
      />
      <p className="section-label">Alternatives</p>
      <h1 className="page-title">{tool.name} alternatives</h1>
      <p className="lede">
        {tool.name} is best for {tool.bestFor.charAt(0).toLowerCase() + tool.bestFor.slice(1).replace(/\.$/, "")}. Skip it
        if {tool.skipIf.charAt(0).toLowerCase() + tool.skipIf.slice(1).replace(/\.$/, "")}. These are the closest
        options.
      </p>

      <div className="table-scroll">
        <table className="catalog">
          <thead>
            <tr>
              <th>Tool</th>
              <th>Entry price</th>
              <th>Best for</th>
              <th>Skip if</th>
              <th>Checked</th>
            </tr>
          </thead>
          <tbody>
            {[tool, ...options].map((o) => (
              <tr key={o.slug}>
                <td data-label="Tool">
                  <span className="alt-cell">
                    <ToolLogo tool={o} size="sm" />
                    <Link href={`/tools/${o.slug}`}>{o.name}</Link>
                  </span>
                </td>
                <td data-label="Entry price">{formatEntryPrice(o)}</td>
                <td data-label="Best for">{o.bestFor}</td>
                <td data-label="Skip if">{o.skipIf}</td>
                <td data-label="Checked">{formatDate(o.lastVerified)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Faq items={faqs} />
    </main>
  );
}
