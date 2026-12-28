import Link from "next/link";
import { ApiPriceTable, PriceNote } from "@/components/ApiPriceTable";
import { JsonLd } from "@/components/chrome";
import { Crumbs } from "@/components/faq";
import { models, modelsFor, monthlyCost, pricesUpdatedOn, providers, usd } from "@/lib/api-prices";
import { currentYear } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export function generateMetadata() {
  return pageMeta({
    title: `AI API Pricing (${currentYear()}): Claude, GPT, Gemini and More`,
    description: `Price per million tokens for ${models.length} models from ${providers.length} providers, with context sizes and an example monthly bill. Updated from an open price list.`,
    path: "/api-pricing",
  });
}

export default function ApiPricing() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "API pricing", path: "/api-pricing" },
        ])}
      />
      <Crumbs
        items={[
          { name: "Home", href: "/" },
          { name: "API pricing", href: "/api-pricing" },
        ]}
      />
      <p className="section-label">{`${models.length} models · ${providers.length} providers`}</p>
      <h1 className="page-title">AI API pricing ({currentYear()})</h1>
      <p className="lede">
        What each model costs per million tokens. To price your own workload, use the{" "}
        <Link href="/llm-cost-calculator">LLM cost calculator</Link>. To see what moved, check{" "}
        <Link href="/price-changes">price changes</Link>.
      </p>

      <div className="grid-links provider-links">
        {providers.map((p) => {
          const list = modelsFor(p.slug);
          const cheapest = [...list].sort((a, b) => monthlyCost(a) - monthlyCost(b))[0];
          return (
            <Link key={p.slug} href={`/api-pricing/${p.slug}`} className="comp-nav-card">
              <span className="comp-nav-vs">{p.company}</span>
              <span className="comp-nav-title">{p.family} API pricing</span>
              <span className="comp-nav-action">
                {list.length} models{cheapest ? ` · from ${usd(cheapest.input)} input` : ""}
              </span>
            </Link>
          );
        })}
      </div>

      {providers.map((p) => (
        <section key={p.slug} aria-labelledby={`h-${p.slug}`}>
          <h2 id={`h-${p.slug}`} className="section-label">
            {p.company}
          </h2>
          <ApiPriceTable models={modelsFor(p.slug)} />
        </section>
      ))}
      <PriceNote updatedOn={pricesUpdatedOn} />
    </main>
  );
}
