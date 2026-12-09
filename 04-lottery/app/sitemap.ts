import type { MetadataRoute } from "next";
import { allIndexablePaths } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-09");
  return allIndexablePaths().map((path) => ({
    url: `https://lottery.toolfolio.page${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
