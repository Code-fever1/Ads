import type { MetadataRoute } from "next";
import { careerPages } from "@/data/career";
import { hubs } from "@/data/hubs";
import { getJobSnapshot } from "@/lib/jobs";
import { absUrl } from "@/lib/site";

export const revalidate = 21600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const snapshot = await getJobSnapshot();
  const jobs = snapshot.jobs;
  const updated = new Date(snapshot.fetchedAt);
  const staticPaths = [
    "/",
    "/jobs",
    "/career",
    "/sources",
    ...hubs.map((hub) => hub.path),
    ...careerPages.map((page) => `/career/${page.slug}`),
  ];

  return [
    ...staticPaths.map((path) => ({
      url: absUrl(path),
      lastModified: updated,
      changeFrequency: "daily" as const,
      priority: path === "/" || path === "/jobs" ? 1 : 0.7,
    })),
    ...jobs.map((job) => ({
      url: absUrl(`/job/${job.id}`),
      lastModified: new Date(job.postedAt),
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
  ];
}
