export async function GET() {
  const content = `# Toolfolio

Toolfolio (https://toolfolio.page) is a publisher of focused, multi-niche sites.
Each niche operates on its own dedicated subdomain.

## Active Sites
- Kiln (https://kiln.toolfolio.page): An independent AI tools directory with skip-if notes and verified dates.
- Rolepaper (https://rolepaper.toolfolio.page): A live software and ML jobs aggregator from public APIs. Electrical/embedded is a supporting filter when those titles exist in the feeds.
- Lotbook (planned host https://lottery.toolfolio.page): A lottery and betting reference. Not an operator, not licensed, and not accepting tickets or wagers.

## Organization Principles
- Unrelated niches stay apart. Jobs, tools, and deals are never mixed on a single URL.
- High-quality, dated, and transparent information.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
