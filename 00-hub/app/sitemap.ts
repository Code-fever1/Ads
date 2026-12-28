import type { MetadataRoute } from "next";
import { events } from "@/lib/events";
import { au2026, currentUsYear, uk2026 } from "@/lib/figures";
import { countries, holidaysCheckedOn, holidayYears } from "@/lib/holidays";
import { stories, usedCategories } from "@/lib/news";
import { occupations, occupationsCheckedOn } from "@/lib/occupations";
import { ukOccupations, ukOccupationsCheckedOn } from "@/lib/uk-occupations";
import { auSalaries, hourlySlug, salarySlug, ukHourly, ukSalaries, usHourly, usSalaries } from "@/lib/salaries";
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

  // Pay pages change when their tax figures do.
  const pay: [string, string, string[]][] = [
    ["uk", uk2026.meta.checkedOn, [...ukSalaries.map(salarySlug), ...ukHourly.map(hourlySlug)]],
    ["us", currentUsYear().meta.checkedOn, [...usSalaries.map(salarySlug), ...usHourly.map(hourlySlug)]],
    ["au", au2026.meta.checkedOn, auSalaries.map(salarySlug)],
  ];
  const salaryPages: MetadataRoute.Sitemap = pay.flatMap(([country, lastModified, slugs]) =>
    slugs.map((slug) => ({
      url: `${BASE}/salary/${country}/${slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  );

  return [
    { url: BASE, lastModified: newestTool, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/tools`, lastModified: newestTool, changeFrequency: "weekly", priority: 0.9 },
    ...toolPages,
    { url: `${BASE}/news`, lastModified: stories[0]?.published ?? today, changeFrequency: "hourly", priority: 0.9 },
    { url: `${BASE}/news/policy`, lastModified: "2026-12-28", changeFrequency: "yearly", priority: 0.3 },
    ...usedCategories.map((category) => ({
      url: `${BASE}/news/category/${category}`,
      lastModified: stories.find((s) => s.category === category)?.published ?? today,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
    ...stories.map((story) => ({
      url: `${BASE}/news/${story.slug}`,
      lastModified: story.updated ?? story.published,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/salary`, lastModified: newestTool, changeFrequency: "monthly", priority: 0.8 },
    ...salaryPages,
    { url: `${BASE}/salary/us/jobs`, lastModified: occupationsCheckedOn, changeFrequency: "yearly", priority: 0.7 },
    ...occupations.map((o) => ({
      url: `${BASE}/salary/us/jobs/${o.slug}`,
      lastModified: occupationsCheckedOn,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${BASE}/salary/uk/jobs`, lastModified: ukOccupationsCheckedOn, changeFrequency: "yearly", priority: 0.7 },
    ...ukOccupations.map((o) => ({
      url: `${BASE}/salary/uk/jobs/${o.slug}`,
      lastModified: ukOccupationsCheckedOn,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${BASE}/days-until`, lastModified: today, changeFrequency: "daily", priority: 0.7 },
    ...events.map((e) => ({
      url: `${BASE}/days-until/${e.slug}`,
      lastModified: today,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
    { url: `${BASE}/week-number`, lastModified: today, changeFrequency: "daily", priority: 0.5 },
    { url: `${BASE}/holidays`, lastModified: holidaysCheckedOn, changeFrequency: "monthly", priority: 0.7 },
    ...Object.keys(countries).flatMap((country) =>
      holidayYears.map((year) => ({
        url: `${BASE}/holidays/${country}/${year}`,
        lastModified: holidaysCheckedOn,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ),
    { url: `${BASE}/widgets`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/about`, lastModified: "2026-12-28", changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/contact`, lastModified: "2026-12-28", changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privacy`, lastModified: "2026-12-27", changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/disclosure`, lastModified: "2026-12-27", changeFrequency: "yearly", priority: 0.3 },
  ];
}
