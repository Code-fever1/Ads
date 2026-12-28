import { categories, tools } from "@/lib/tools";

export const dynamic = "force-static";
// Re-rendered daily so tool names that carry a year stay current.
export const revalidate = 86400;

export async function GET() {
  const toolLines = tools
    .map((t) => `- ${t.name} (https://toolfolio.page/tools/${t.slug}): ${t.short} [${categories[t.category].label}]`)
    .join("\n");

  const content = `# Toolfolio

Toolfolio (https://toolfolio.page) publishes free online calculators and browser tools, plus focused sections for AI tools and software jobs.

## Tools on toolfolio.page
${toolLines}

Tax and pay calculators use official figures (IRS, GOV.UK/HMRC, ATO, UAE government) and each page lists its sources and the date they were last checked. Results are estimates, not tax, legal or financial advice.

## News
- https://toolfolio.page/news: sourced news on money, work, technology and holidays for the US and UK.

## Pay, dates and holidays
- https://toolfolio.page/salary: take-home pay for common salaries in the UK, US and Australia.
- https://toolfolio.page/salary/uk/jobs: median UK pay by job (ONS).
- https://toolfolio.page/salary/us/jobs: median US pay by job (BLS).
- https://toolfolio.page/holidays: public holidays in the UK, US, Canada and Australia.
- https://toolfolio.page/days-until: countdowns to common dates.

## Other sites
- Kiln (https://toolfolio.page/ai): An independent AI tools directory with skip-if notes and verified dates.
- Rolepaper (https://toolfolio.page/jobs): A live software and ML jobs aggregator from public APIs.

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
