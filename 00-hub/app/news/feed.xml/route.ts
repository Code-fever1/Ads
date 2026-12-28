import { stories } from "@/lib/news";
import { absUrl } from "@/lib/site";

export const dynamic = "force-static";

const xml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = stories
    .slice(0, 30)
    .map(
      (s) => `<item><title>${xml(s.title)}</title><link>${absUrl(`/news/${s.slug}`)}</link><guid>${absUrl(
        `/news/${s.slug}`,
      )}</guid><pubDate>${new Date(s.published).toUTCString()}</pubDate><description>${xml(s.description)}</description></item>`,
    )
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Toolfolio News</title>
<link>${absUrl("/news")}</link>
<description>Sourced news on money, work, technology and holidays for the US and UK.</description>
<language>en</language>
${items}
</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
