import Link from "next/link";
import { PriceNote } from "@/components/ApiPriceTable";
import { JsonLd } from "@/components/chrome";
import { CostCalculator } from "@/components/CostCalculator";
import { Crumbs, Faq } from "@/components/faq";
import { models, pricesUpdatedOn } from "@/lib/api-prices";
import { currentYear } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export function generateMetadata() {
  return pageMeta({
    title: `LLM Cost Calculator (${currentYear()}): Monthly API Bill by Model`,
    description: `Enter requests and tokens to compare the monthly API cost of ${models.length} models from Claude, GPT, Gemini, Grok, Mistral, DeepSeek and others.`,
    path: "/llm-cost-calculator",
  });
}

const faqs = [
  {
    question: "What is a token?",
    answer: "A piece of text a model reads or writes. In English one token is roughly three quarters of a word.",
  },
  {
    question: "Why can the real bill differ?",
    answer:
      "Cached input, batch discounts, long-context surcharges, tool calls and reasoning tokens all change the total. Treat this as a first estimate.",
  },
];

export default function CostCalculatorPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "LLM cost calculator", path: "/llm-cost-calculator" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Crumbs
        items={[
          { name: "Home", href: "/" },
          { name: "LLM cost calculator", href: "/llm-cost-calculator" },
        ]}
      />
      <p className="section-label">Calculator</p>
      <h1 className="page-title">LLM cost calculator</h1>
      <p className="lede">
        Describe one request and how many you send, and every model is priced for a 30-day month, cheapest first.
        Full price lists are on <Link href="/api-pricing">API pricing</Link>.
      </p>
      <CostCalculator models={models} />
      <PriceNote updatedOn={pricesUpdatedOn} />
      <Faq items={faqs} />
    </main>
  );
}
