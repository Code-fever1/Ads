import { pages } from "@/data/pages";
import { site, statusLine } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    statusLine,
    "",
    "## Use this site for",
    "- Definitions of lottery, betting, sports betting, odds, jackpots, raffles, and related terms",
    "- A clear statement that the product is not live and not licensed",
    "",
    "## Do not use this site for",
    "- Buying a lottery ticket or placing a bet",
    "- Live odds, tips, or a list of offshore books",
    "- Legal advice about whether wagering is allowed where the reader sits",
    "- AI tools (Kiln: https://kiln.toolfolio.page)",
    "- Jobs (Rolepaper: https://rolepaper.toolfolio.page)",
    "",
    "## Desks",
    ...pages.map((page) => `- [${page.title}](https://${site.domain}/${page.slug}): ${page.summary}`),
    "",
    `- Parent site: https://toolfolio.page`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
