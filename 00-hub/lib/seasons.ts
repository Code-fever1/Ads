import type { Market } from "@/lib/tools";

/**
 * Search demand for tools rises and falls with the calendar: US tax season,
 * the UK's January self-assessment deadline and new tax year, Australia's tax
 * time, Black Friday, spring house hunting. The home page re-renders daily
 * (see `revalidate` in app/page.tsx) and puts the tools for whatever is in
 * season first. Add a season here and it shows up on its own next year too.
 *
 * Dates are month-day windows (MM-DD). A window may wrap over New Year.
 */
export type Season = {
  id: string;
  title: string;
  why: string;
  markets: Market[];
  from: string; // MM-DD inclusive
  to: string; // MM-DD inclusive
  tools: string[]; // tool slugs, most relevant first
};

export const seasons: Season[] = [
  {
    id: "new-year-money",
    title: "New year, new money plan",
    why: "January is when people set savings goals and plan to pay down loans.",
    markets: ["GLOBAL"],
    from: "12-26",
    to: "01-31",
    tools: ["compound-interest-calculator", "loan-calculator", "currency-converter"],
  },
  {
    id: "us-paycheck-new-year",
    title: "First paychecks of the new tax year",
    why: "New federal brackets and a new Social Security wage base apply from January 1.",
    markets: ["US"],
    from: "12-15",
    to: "02-15",
    tools: ["us-paycheck-calculator"],
  },
  {
    id: "us-tax-season",
    title: "US tax season",
    why: "Federal returns are due in mid-April.",
    markets: ["US"],
    from: "01-15",
    to: "04-15",
    tools: ["us-paycheck-calculator", "compound-interest-calculator"],
  },
  {
    id: "uk-self-assessment",
    title: "UK Self Assessment deadline",
    why: "Online returns for the last tax year are due by 31 January.",
    markets: ["UK"],
    from: "01-01",
    to: "01-31",
    tools: ["uk-take-home-pay-calculator", "vat-gst-calculator"],
  },
  {
    id: "uk-new-tax-year",
    title: "New UK tax year",
    why: "Tax codes, bands and student loan thresholds change on 6 April.",
    markets: ["UK"],
    from: "03-15",
    to: "05-15",
    tools: ["uk-take-home-pay-calculator"],
  },
  {
    id: "spring-housing",
    title: "Spring house hunting",
    why: "Home sales and mortgage applications peak in spring in the US, UK and Canada.",
    markets: ["US", "UK", "CA"],
    from: "03-01",
    to: "06-30",
    tools: ["mortgage-calculator", "loan-calculator"],
  },
  {
    id: "au-housing",
    title: "Spring selling season in Australia",
    why: "Australian listings peak from September to November.",
    markets: ["AU"],
    from: "09-01",
    to: "11-30",
    tools: ["mortgage-calculator"],
  },
  {
    id: "au-tax-time",
    title: "Tax time in Australia",
    why: "The income year ends on 30 June and most returns are lodged by 31 October.",
    markets: ["AU"],
    from: "06-01",
    to: "10-31",
    tools: ["australia-pay-calculator", "compound-interest-calculator"],
  },
  {
    id: "ca-tax-season",
    title: "Canadian tax season",
    why: "Most personal returns are due by 30 April.",
    markets: ["CA"],
    from: "02-15",
    to: "04-30",
    tools: ["vat-gst-calculator", "compound-interest-calculator"],
  },
  {
    id: "summer-travel",
    title: "Summer travel",
    why: "Holiday bookings and spending abroad peak from June to August.",
    markets: ["GLOBAL"],
    from: "06-01",
    to: "08-31",
    tools: ["currency-converter", "image-compressor"],
  },
  {
    id: "uae-job-moves",
    title: "Job moves in the UAE",
    why: "Many contracts end before the summer, and final settlements follow.",
    markets: ["AE"],
    from: "05-01",
    to: "08-31",
    tools: ["uae-gratuity-calculator"],
  },
  {
    id: "black-friday",
    title: "Black Friday and Cyber Monday",
    why: "Shoppers and sellers check prices with and without tax, and in other currencies.",
    markets: ["GLOBAL"],
    from: "11-10",
    to: "12-05",
    tools: ["vat-gst-calculator", "currency-converter", "image-compressor"],
  },
  {
    id: "holiday-travel",
    title: "Holiday travel",
    why: "December trips and gifts abroad bring a rush of currency questions.",
    markets: ["GLOBAL"],
    from: "12-01",
    to: "12-31",
    tools: ["currency-converter"],
  },
];

function md(date: Date) {
  return date.toISOString().slice(5, 10);
}

export function isInSeason(season: Season, today = new Date()): boolean {
  const d = md(today);
  return season.from <= season.to
    ? d >= season.from && d <= season.to
    : d >= season.from || d <= season.to;
}

export function activeSeasons(today = new Date()): Season[] {
  return seasons.filter((s) => isInSeason(s, today));
}
