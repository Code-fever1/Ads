/** Stories from data/news, checked and combined by scripts/check-news.mjs before each build. */
import index from "@/data/news-index.json";

export type Category = "money" | "jobs" | "tech" | "ai" | "holidays" | "world";

export type Story = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated?: string;
  category: Category;
  region: "us" | "uk" | "both";
  keyPoints: string[];
  body: { p?: string; h2?: string; list?: string[] }[];
  sources: { name: string; url: string }[];
  related: string[];
};

export const categoryNames: Record<Category, string> = {
  money: "Money and tax",
  jobs: "Work and jobs",
  tech: "Technology",
  ai: "AI",
  holidays: "Holidays and dates",
  world: "World",
};

/** Newest first. */
export const stories = index as Story[];
export const storiesIn = (category: Category) => stories.filter((s) => s.category === category);
export const usedCategories = (Object.keys(categoryNames) as Category[]).filter((c) => storiesIn(c).length > 0);

export const newsDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  }).format(new Date(iso));
