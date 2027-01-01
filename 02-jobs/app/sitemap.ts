import type { MetadataRoute } from "next";
import { careerPages } from "@/data/career";
import { hubs } from "@/data/hubs";
import { getJobSnapshot } from "@/lib/jobs";
import { absUrl } from "@/lib/site";

export const revalidate = 21600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const snapshot = await getJobSnapshot();
  const updated = new Date(snapshot.fetchedAt);
  const staticPaths = [
    "/",
    "/latest",
    "/career",
    "/sources",
    ...hubs.map((hub) => hub.path),
    ...careerPages.map((page) => `/career/${page.slug}`),
  ];

  return staticPaths.map((path) => ({
    url: absUrl(path),
    lastModified: updated,
    changeFrequency: "daily" as const,
    priority: path === "/" || path === "/latest" ? 1 : 0.7,
  }));
}
