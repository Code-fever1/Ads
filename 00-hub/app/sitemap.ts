import type { MetadataRoute } from "next";
import { tools } from "@/lib/tools";

// Rebuilt daily so lastmod stays honest for pages whose data changes (currency rates).
export const revalidate = 86400;

const BASE = "https://toolfolio.page";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().slice(0, 10);
  const newestTool = tools.map((t) => t.updated).sort().at(-1) ?? today;

  const toolPages: MetadataRoute.Sitemap = tools.map((t) => ({
    url: `${BASE}/tools/${t.slug}`,
    // The currency page's data changes every working day; other pages change when their figures or text do.
    lastModified: t.slug === "currency-converter" ? today : t.updated,
    changeFrequency: t.slug === "currency-converter" ? "daily" : "monthly",
    priority: 0.9,
  }));

  return [
    { url: BASE, lastModified: newestTool, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/tools`, lastModified: newestTool, changeFrequency: "weekly", priority: 0.9 },
    ...toolPages,
    { url: `${BASE}/privacy`, lastModified: "2026-12-27", changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/disclosure`, lastModified: "2026-12-27", changeFrequency: "yearly", priority: 0.3 },
  ];
}
