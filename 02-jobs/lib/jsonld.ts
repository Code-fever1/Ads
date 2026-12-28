import type { CareerPage, Hub, Job } from "@/lib/types";
import { absUrl, site } from "@/lib/site";

export const rolepaperOrg = {
  "@type": "Organization" as const,
  "@id": absUrl("/#organization"),
  name: site.name,
  url: absUrl("/"),
  logo: absUrl("/mark.png"),
  description: site.description,
  parentOrganization: {
    "@type": "Organization",
    name: "Toolfolio",
    url: "https://toolfolio.page",
  },
};

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    ...rolepaperOrg,
  };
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
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absUrl(item.path),
    })),
  };
}

export function hubListJsonLd(hub: Hub, jobs: Job[]) {
  return itemListJsonLd(
    hub.title,
    hub.path,
    jobs.slice(0, 20).map((job) => ({
      name: `${job.title} at ${job.company}`,
      path: `/job/${job.id}`,
    })),
  );
}

export function articleJsonLd(page: CareerPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.summary,
    datePublished: "2026-09-19",
    dateModified: "2026-09-19",
    inLanguage: "en",
    author: rolepaperOrg,
    publisher: rolepaperOrg,
    mainEntityOfPage: absUrl(`/career/${page.slug}`),
    image: absUrl("/mark.png"),
  };
}
