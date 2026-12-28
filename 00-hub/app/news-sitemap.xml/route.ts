import { stories } from "@/lib/news";
import { absUrl } from "@/lib/site";

// Google wants only the last two days here, so this is re-checked every hour.
export const revalidate = 3600;

const xml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const since = Date.now() - 2 * 86_400_000;
  const urls = stories
    .filter((s) => Date.parse(s.published) >= since)
    .map(
      (s) => `<url><loc>${absUrl(`/news/${s.slug}`)}</loc><news:news><news:publication><news:name>Toolfolio News</news:name><news:language>en</news:language></news:publication><news:publication_date>${s.published}</news:publication_date><news:title>${xml(s.title)}</news:title></news:news></url>`,
    )
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
