/**
 * Tool registry. Every tool page, the home page, /tools, the sitemap and
 * llms.txt read from this list, so a new tool is one entry here plus one
 * folder in app/tools/<slug>/. See TOOLS.md.
 */

import { currentUsYear } from "@/lib/figures";

export type Market = "US" | "UK" | "CA" | "AU" | "SG" | "AE" | "GLOBAL";

export type Category = "money" | "pay" | "business" | "developer" | "files" | "dates" | "everyday";

export type ToolEntry = {
  slug: string;
  name: string;
  /** One line for cards and meta descriptions. */
  short: string;
  category: Category;
  markets: Market[];
  /** Words people type, used by the on-page filter. */
  keywords: string[];
  /** Last time the page or its figures changed (YYYY-MM-DD). Drives sitemap lastmod. */
  updated: string;
  /** schema.org applicationCategory */
  appCategory:
    | "FinanceApplication"
    | "DeveloperApplication"
    | "MultimediaApplication"
    | "BusinessApplication"
    | "UtilitiesApplication";
};

export const categories: Record<Category, { label: string; blurb: string }> = {
  money: { label: "Money & loans", blurb: "Mortgages, loans, savings and currency" },
  pay: { label: "Salary & take-home pay", blurb: "What lands in your account after tax" },
  business: { label: "Business & freelance", blurb: "VAT, GST and end-of-service pay" },
  developer: { label: "Developer tools", blurb: "Format, check and clean data" },
  files: { label: "File tools", blurb: "Run in your browser. Files never leave your device" },
  dates: { label: "Dates & time", blurb: "Count days, ages and weeks" },
  everyday: { label: "Everyday maths", blurb: "Percentages and quick sums" },
};

export const marketLabels: Record<Market, string> = {
  US: "United States",
  UK: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  SG: "Singapore",
  AE: "UAE",
  GLOBAL: "Worldwide",
};

export const tools: ToolEntry[] = [
  {
    slug: "mortgage-calculator",
    name: "Mortgage Calculator",
    short: "Monthly payment with taxes, insurance and PMI, plus a full amortization schedule.",
    category: "money",
    markets: ["US", "UK", "CA", "AU", "SG", "AE"],
    keywords: ["mortgage", "home loan", "house payment", "amortization", "pmi", "bond"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "loan-calculator",
    name: "Loan Calculator",
    short: "Payments for car, personal and student loans, and how much extra payments save.",
    category: "money",
    markets: ["GLOBAL"],
    keywords: ["loan", "car loan", "auto loan", "personal loan", "emi", "repayment", "apr"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    short: "See how savings and monthly deposits grow, year by year.",
    category: "money",
    markets: ["GLOBAL"],
    keywords: ["compound interest", "savings", "investment", "interest", "growth", "isa", "401k"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    short: "Convert USD, GBP, EUR, CAD, AUD, SGD, AED and more at today's reference rates.",
    category: "money",
    markets: ["GLOBAL"],
    keywords: ["currency", "exchange rate", "fx", "usd to gbp", "aed", "convert money"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "uk-take-home-pay-calculator",
    name: "UK Take-Home Pay Calculator 2026/27",
    short: "Income tax, National Insurance, student loan and pension for the 2026/27 tax year.",
    category: "pay",
    markets: ["UK"],
    keywords: ["uk salary", "take home pay", "income tax", "national insurance", "paye", "net pay", "scotland"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "us-paycheck-calculator",
    // Getters, so the year follows the calendar without a deploy.
    get name() {
      return `US Paycheck Calculator ${currentUsYear().year}`;
    },
    get short() {
      return `Federal tax, Social Security, Medicare and state tax on every paycheck in ${currentUsYear().year}.`;
    },
    category: "pay",
    markets: ["US"],
    keywords: ["paycheck", "salary after tax", "take home pay", "federal tax", "fica", "net pay", "w-4"],
    updated: "2026-12-28",
    appCategory: "FinanceApplication",
  },
  {
    slug: "australia-pay-calculator",
    name: "Australia Pay Calculator 2026–27",
    short: "Take-home pay after income tax, Medicare levy and offsets, with super shown separately.",
    category: "pay",
    markets: ["AU"],
    keywords: ["australia salary", "take home pay", "ato", "medicare levy", "super", "net income"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "canada-pay-calculator",
    name: "Canada Take-Home Pay Calculator 2027",
    short: "Federal and provincial tax, CPP and EI on a 2027 salary, outside Quebec.",
    category: "pay",
    markets: ["CA"],
    keywords: ["canada salary", "take home pay", "cra", "cpp", "ei", "ontario tax", "after tax", "paycheque"],
    updated: "2026-12-28",
    appCategory: "FinanceApplication",
  },
  {
    slug: "uae-gratuity-calculator",
    name: "UAE Gratuity Calculator",
    short: "End-of-service benefit for private-sector employees under the UAE Labour Law.",
    category: "business",
    markets: ["AE"],
    keywords: ["gratuity", "end of service", "uae", "dubai", "labour law", "eosb", "final settlement"],
    updated: "2026-12-27",
    appCategory: "FinanceApplication",
  },
  {
    slug: "vat-gst-calculator",
    name: "VAT & GST Calculator",
    short: "Add or remove VAT, GST or HST for the UK, UAE, Singapore, Australia and Canada.",
    category: "business",
    markets: ["UK", "AE", "SG", "AU", "CA"],
    keywords: ["vat", "gst", "hst", "sales tax", "add vat", "remove vat", "reverse vat"],
    updated: "2026-12-27",
    appCategory: "BusinessApplication",
  },
  {
    slug: "us-sales-tax-calculator",
    name: "US Sales Tax Calculator",
    short: "Add or remove sales tax with the state rate for all 50 states and DC.",
    category: "business",
    markets: ["US"],
    keywords: ["sales tax", "sales tax calculator", "reverse sales tax", "sales tax by state", "us tax"],
    updated: "2026-12-28",
    appCategory: "BusinessApplication",
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    short: "Pretty-print, minify and validate JSON, with the exact line of any error.",
    category: "developer",
    markets: ["GLOBAL"],
    keywords: ["json", "formatter", "beautify", "validator", "minify", "pretty print", "lint"],
    updated: "2026-12-27",
    appCategory: "DeveloperApplication",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    short: "Shrink JPG, PNG and WebP images in your browser. Nothing is uploaded.",
    category: "files",
    markets: ["GLOBAL"],
    keywords: ["compress image", "reduce image size", "jpg", "png", "webp", "resize", "photo"],
    updated: "2026-12-27",
    appCategory: "MultimediaApplication",
  },
  {
    slug: "date-calculator",
    name: "Date Calculator",
    short: "Days between two dates, weekdays, and dates a number of days or months away.",
    category: "dates",
    markets: ["GLOBAL"],
    keywords: ["date", "days between", "add days", "working days", "duration", "calendar"],
    updated: "2026-12-28",
    appCategory: "UtilitiesApplication",
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    short: "Exact age in years, months and days, and days until the next birthday.",
    category: "dates",
    markets: ["GLOBAL"],
    keywords: ["age", "how old am i", "date of birth", "birthday"],
    updated: "2026-12-28",
    appCategory: "UtilitiesApplication",
  },
  {
    slug: "stamp-duty-calculator",
    name: "Stamp Duty Calculator",
    short: "Stamp Duty Land Tax on a home in England or Northern Ireland, band by band.",
    category: "money",
    markets: ["UK"],
    keywords: ["stamp duty", "sdlt", "land tax", "first time buyer", "second home"],
    updated: "2026-12-28",
    appCategory: "FinanceApplication",
  },
  {
    slug: "hourly-to-salary-calculator",
    name: "Hourly to Salary Calculator",
    short: "Turn an hourly, daily or monthly rate into a yearly salary, and back.",
    category: "pay",
    markets: ["GLOBAL"],
    keywords: ["hourly to salary", "hourly rate", "annual salary", "wage", "how much a year"],
    updated: "2026-12-28",
    appCategory: "FinanceApplication",
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    short: "Percent of a number, percentage change, increase and discount.",
    category: "everyday",
    markets: ["GLOBAL"],
    keywords: ["percentage", "percent", "discount", "increase", "percentage change"],
    updated: "2026-12-28",
    appCategory: "UtilitiesApplication",
  },
];

export function getTool(slug: string): ToolEntry {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
}

/** Related tools: same category first, then shared markets. */
export function relatedTools(slug: string, limit = 4): ToolEntry[] {
  const tool = getTool(slug);
  const others = tools.filter((t) => t.slug !== slug);
  const score = (t: ToolEntry) =>
    (t.category === tool.category ? 2 : 0) +
    (t.markets.some((m) => tool.markets.includes(m)) ? 1 : 0);
  return others.sort((a, b) => score(b) - score(a)).slice(0, limit);
}
