import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiPriceTable, PriceNote } from "@/components/ApiPriceTable";
import { JsonLd } from "@/components/chrome";
import { Crumbs, Faq } from "@/components/faq";
import { modelsFor, monthlyCost, pricesUpdatedOn, providers, tokens, usd } from "@/lib/api-prices";
import { currentYear } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return providers.filter((p) => modelsFor(p.slug).length).map((p) => ({ provider: p.slug }));
}

type Props = { params: Promise<{ provider: string }> };

async function load(params: Props["params"]) {
  const { provider } = await params;
  const info = providers.find((p) => p.slug === provider);
  const list = modelsFor(provider);
  if (!info || !list.length) notFound();
  const byCost = [...list].sort((a, b) => monthlyCost(a) - monthlyCost(b));
  return { info, list, cheapest: byCost[0], dearest: byCost[byCost.length - 1] };
}

export async function generateMetadata({ params }: Props) {
  const { info, list, cheapest } = await load(params);
  return pageMeta({
    title: `${info.family} API Pricing (${currentYear()}): Cost per Million Tokens`,
    description: `${info.company} API prices for ${list.length} models, from ${usd(cheapest.input)} per million input tokens (${cheapest.id}), with context sizes and an example monthly bill.`,
    path: `/api-pricing/${info.slug}`,
  });
}

export default async function ProviderPricing({ params }: Props) {
  const { info, list, cheapest, dearest } = await load(params);
  const longest = [...list].sort((a, b) => (b.context ?? 0) - (a.context ?? 0))[0];
  const faqs = [
    {
      question: `What is the cheapest ${info.company} API model?`,
      answer: `${cheapest.id}, at ${usd(cheapest.input)} per million input tokens and ${usd(cheapest.output)} per million output tokens.`,
    },
    {
      question: `What is the most expensive ${info.company} model per request?`,
      answer: `${dearest.id}: ${usd(dearest.input)} input and ${usd(dearest.output)} output per million tokens.`,
    },
    ...(longest.context
      ? [
          {
            question: `Which ${info.company} model has the longest context window?`,
            answer: `${longest.id} accepts up to ${tokens(longest.context)} input tokens.`,
          },
        ]
      : []),
  ];

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "API pricing", path: "/api-pricing" },
          { name: info.family, path: `/api-pricing/${info.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Crumbs
        items={[
          { name: "Home", href: "/" },
          { name: "API pricing", href: "/api-pricing" },
          { name: info.family, href: `/api-pricing/${info.slug}` },
        ]}
      />
      <p className="section-label">{info.company}</p>
      <h1 className="page-title">
        {info.family} API pricing ({currentYear()})
      </h1>
      <p className="lede">
        {info.company} lists {list.length} models here. The cheapest is {cheapest.id}: about $
        {Math.round(monthlyCost(cheapest)).toLocaleString("en-US")} a month for 1,000 requests a day, against $
        {Math.round(monthlyCost(dearest)).toLocaleString("en-US")} for {dearest.id}.
      </p>
      <ApiPriceTable models={list} />
      <PriceNote updatedOn={pricesUpdatedOn} />
      <p>
        <Link href="/llm-cost-calculator">Price your own workload</Link> or{" "}
        <Link href="/api-pricing">compare every provider</Link>.
      </p>
      <Faq items={faqs} />
    </main>
  );
}
