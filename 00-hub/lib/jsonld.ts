import { absUrl } from "@/lib/site";
import type { Story } from "@/lib/news";
import type { ToolEntry } from "@/lib/tools";

const ORG_ID = absUrl("/#organization");

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Toolfolio",
    url: "https://toolfolio.page",
    logo: "https://toolfolio.page/mark.png",
    description:
      "Free online calculators and browser tools for pay, tax, loans, currency, developers and files, plus Kiln (AI tools) and Rolepaper (software jobs).",
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absUrl("/#website"),
    name: "Toolfolio",
    url: "https://toolfolio.page",
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
    description: "Free online calculators and browser tools. No sign-up, nothing uploaded.",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function toolJsonLd(tool: ToolEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: absUrl(`/tools/${tool.slug}`),
    description: tool.short,
    applicationCategory: tool.appCategory,
    operatingSystem: "Any (runs in the browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    dateModified: tool.updated,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": ORG_ID },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function itemListJsonLd(entries: ToolEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: entries.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: absUrl(`/tools/${t.slug}`),
    })),
  };
}

export function newsArticleJsonLd(story: Story) {
  const url = absUrl(`/news/${story.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: story.title,
    description: story.description,
    datePublished: story.published,
    dateModified: story.updated ?? story.published,
    image: [`${url}/opengraph-image`],
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Toolfolio News Desk", url: absUrl("/news/policy") },
    publisher: { "@id": ORG_ID },
    citation: story.sources.map((source) => source.url),
  };
}
