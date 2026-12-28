import type { MetadataRoute } from "next";

const aiCrawlers = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  // Job API responses and filtered views are not pages.
  const disallow = ["/jobs/api/", "/jobs/*?"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: [
      "https://toolfolio.page/sitemap.xml",
      "https://toolfolio.page/news-sitemap.xml",
      "https://toolfolio.page/ai/sitemap.xml",
      "https://toolfolio.page/jobs/sitemap.xml",
    ],
    host: "https://toolfolio.page",
  };
}
