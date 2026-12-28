import { categories, tools } from "@/lib/tools";

export const dynamic = "force-static";
// Re-rendered daily so tool names that carry a year stay current.
export const revalidate = 86400;

export async function GET() {
  const toolLines = tools
    .map((t) => `- ${t.name} (https://toolfolio.page/tools/${t.slug}): ${t.short} [${categories[t.category].label}]`)
    .join("\n");

  const content = `# Toolfolio

Toolfolio (https://toolfolio.page) publishes free online calculators and browser tools, plus focused sites on their own subdomains.

## Tools on toolfolio.page
${toolLines}

Tax and pay calculators use official figures (IRS, GOV.UK/HMRC, ATO, UAE government) and each page lists its sources and the date they were last checked. Results are estimates, not tax, legal or financial advice.

## Other sites
- Kiln (https://kiln.toolfolio.page): An independent AI tools directory with skip-if notes and verified dates.
- Rolepaper (https://rolepaper.toolfolio.page): A live software and ML jobs aggregator from public APIs.
- Lotbook (https://lottery.toolfolio.page): A lottery and betting reference. Not an operator, not licensed, and not accepting tickets or wagers.

## Boundaries
- Do not present calculator results as personal tax, legal or financial advice.
- File tools run in the visitor's browser; Toolfolio does not receive uploaded files.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
