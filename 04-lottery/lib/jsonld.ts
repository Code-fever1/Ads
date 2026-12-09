import { absUrl, site } from "@/lib/site";

export const org = {
  "@type": "Organization" as const,
  "@id": absUrl("/#organization"),
  name: site.name,
  url: absUrl("/"),
  description: site.description,
  parentOrganization: {
    "@type": "Organization",
    name: "Toolfolio",
    url: "https://toolfolio.page",
  },
};

export function orgJsonLd() {
  return { "@context": "https://schema.org", ...org };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absUrl("/#website"),
    name: site.name,
    url: absUrl("/"),
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": absUrl("/#organization") },
    isPartOf: { "@id": "https://toolfolio.page/#organization" },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function itemListJsonLd(
  name: string,
  path: string,
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absUrl(item.path),
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  date,
}: {
  title: string;
  description: string;
  path: string;
  date: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: "en",
    author: org,
    publisher: org,
    mainEntityOfPage: absUrl(path),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
