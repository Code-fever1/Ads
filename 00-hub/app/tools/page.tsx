import { JsonLd } from "@/components/chrome";
import { ToolFinder } from "@/components/tool-finder";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { tools } from "@/lib/tools";

// Re-rendered daily so tool names that carry a year stay current.
export const revalidate = 86400;

export const metadata = pageMeta({
  title: "All Free Online Tools and Calculators",
  description:
    "Every Toolfolio tool in one place: mortgage, loan and compound interest calculators, take-home pay for the US, UK and Australia, VAT and GST, UAE gratuity, currency, JSON and image tools.",
  path: "/tools",
});

export default function ToolsIndex() {
  return (
    <main>
      <JsonLd data={itemListJsonLd(tools)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Tools", path: "/tools" },
        ])}
      />
      <section className="hero small-hero">
        <h1>All tools</h1>
        <p className="lede">
          {tools.length} free calculators and browser tools. No sign-up, and file tools never upload your files.
        </p>
      </section>
      <ToolFinder tools={tools} />
    </main>
  );
}
