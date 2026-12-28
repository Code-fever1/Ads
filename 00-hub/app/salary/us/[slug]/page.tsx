import { notFound } from "next/navigation";
import { SalaryPage } from "@/components/salary-page";
import { UsPayCalculator } from "@/components/tools/us-pay";
import { currentUsYear, usFica, usStates, type FilingStatus, type StateCode } from "@/lib/figures";
import { money } from "@/lib/format";
import { bandSlices, usTakeHome } from "@/lib/pay";
import {
  HOURS_A_YEAR,
  hourlySlug,
  neighbours,
  parseSalarySlug,
  salarySlug,
  usHourly,
  usSalaries,
} from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";

// Re-rendered daily, so the tax year moves on by itself on January 1.
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return [...usSalaries.map(salarySlug), ...usHourly.map(hourlySlug)].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const usd = (v: number, decimals = 0) => money(v, "USD", decimals);

function takeHome(gross: number, extra: { status?: FilingStatus; pretaxPct?: number; state?: StateCode } = {}) {
  return usTakeHome({ year: currentUsYear().year, gross, status: "single", pretaxPct: 0, statePct: 0, ...extra });
}

/** The states with no wage tax share one row; the rest are listed from most take-home to least. */
function stateRows(gross: number) {
  const all = usStates.codes.map((code) => {
    const result = takeHome(gross, { state: code });
    const rule = usStates.rules[code];
    return { code, name: rule.name, year: String(rule.year), tax: result.state, takeHome: result.net };
  });
  const free = all.filter((r) => r.tax === 0 && !usStates.rules[r.code].source);
  const taxed = all.filter((r) => usStates.rules[r.code].source).sort((a, b) => b.takeHome - a.takeHome);
  return {
    free: free.map((r) => r.name),
    rows: [{ name: `${free.length} states with no tax`, year: "All years", tax: 0, takeHome: free[0].takeHome }, ...taxed],
  };
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const query = parseSalarySlug("us", slug);
  if (!query) notFound();
  const name = query.kind === "salary" ? usd(query.value) : `${usd(query.value)} an hour`;
  return { slug, query, name, result: takeHome(query.gross), year: currentUsYear().year };
}

export async function generateMetadata({ params }: Props) {
  const { slug, query, name, result, year } = await load(params);
  const hourly = query.kind === "hourly";
  return pageMeta({
    title: hourly
      ? `${usd(query.value)} an Hour Is ${usd(query.gross)} a Year: Pay After Tax (${year})`
      : `${name} After Tax (${year}): ${usd(result.net / 12)} a Month`,
    description: `${name}${hourly ? ` is ${usd(query.gross)} a year, or` : " a year is"} about ${usd(result.net / 12)} a month after federal tax, Social Security and Medicare in ${year}, before state tax.`,
    path: `/salary/us/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug, query, name, result, year } = await load(params);
  const { gross } = query;
  const byState = stateRows(gross);
  const figures = result.f;
  const monthly = result.net / 12;
  const keptOf100 = takeHome(gross + 100).net - result.net;
  const rise = takeHome(gross + 1000).net - result.net;
  const slices = bandSlices(result.taxable, figures.brackets.single);
  const topRate = slices.length ? Math.round(slices[slices.length - 1].rate * 100) : 0;

  const bands = [
    { label: "Standard deduction 0%", amount: Math.min(gross, figures.standardDeduction.single), tax: 0 },
    ...slices.map((s) => ({ label: `${Math.round(s.rate * 100)}% bracket`, amount: s.amount, tax: s.tax })),
  ];

  const facts = [
    `Federal income tax and FICA take ${(((result.federal + result.socialSecurity + result.medicare) / gross) * 100).toFixed(1)}% of this pay.`,
    `Your top federal bracket is ${topRate}%. It applies only to the pay inside that bracket, not to everything.`,
    `Of your next ${usd(100)}, you keep ${usd(keptOf100)} before state tax. A ${usd(1000)} raise adds ${usd(rise)} a year.`,
    ...(gross > figures.socialSecurityWageBase
      ? [`Social Security stops at ${usd(figures.socialSecurityWageBase)}, so pay above that is not charged the 6.2%.`]
      : [`Social Security (${usFica.socialSecurityRate * 100}%) applies to all of this pay.`]),
    "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming have no state tax on wages. Elsewhere, state tax lowers the figure.",
  ];

  const list = query.kind === "salary" ? usSalaries : usHourly;
  const toSlug = query.kind === "salary" ? salarySlug : hourlySlug;

  return (
    <SalaryPage
      path={`/salary/us/${slug}`}
      currency="USD"
      h1={query.kind === "hourly" ? `${name} is how much a year?` : `${name} after tax`}
      answer={
        query.kind === "hourly"
          ? `${name} is ${usd(gross)} a year at 40 hours a week. After federal income tax, Social Security and Medicare that is about ${usd(monthly)} a month in ${year}, before any state tax.`
          : `A ${name} salary is about ${usd(monthly)} a month after federal income tax, Social Security and Medicare in ${year}, before any state tax.`
      }
      lines={[
        { label: "Gross pay", yearly: gross },
        { label: "Federal income tax", yearly: -result.federal },
        { label: "Social Security", yearly: -result.socialSecurity },
        { label: "Medicare", yearly: -result.medicare },
        { label: "Take-home pay", yearly: result.net },
      ]}
      hoursAYear={HOURS_A_YEAR.us}
      assumptions={`${year} federal rules, single filer, standard deduction, no 401(k). State tax is not in these figures; see the table by state below.`}
      bandsTitle={`Federal tax by bracket (${year}, single)`}
      bands={bands}
      variants={[
        { label: "Married filing jointly (one earner)", takeHome: takeHome(gross, { status: "married" }).net },
        { label: "Head of household", takeHome: takeHome(gross, { status: "head" }).net },
        { label: "5% into a traditional 401(k)", takeHome: takeHome(gross, { pretaxPct: 5 }).net },
      ]}
      facts={facts}
      states={{
        title: `${name} after tax by state`,
        rows: byState.rows,
        note: `No tax on wages: ${byState.free.join(", ")}. Figures are for a single filer with only the standard deduction or exemption: ${year} federal tax plus each state's rules for the year shown. ${usStates.excludes}`,
      }}
      nearby={neighbours(list, query.value).map((v) => ({
        label: query.kind === "salary" ? usd(v) : `${usd(v)} an hour`,
        href: `/salary/us/${toSlug(v)}`,
        takeHome: takeHome(query.kind === "salary" ? v : v * HOURS_A_YEAR.us).net,
        current: v === query.value,
      }))}
      faqs={[
        query.kind === "hourly"
          ? {
              q: `How much is ${name} a year?`,
              a: `${usd(gross)} a year before tax, at 40 hours a week for 52 weeks.`,
            }
          : {
              q: `How much is ${name} a year per hour?`,
              a: `${usd(gross / HOURS_A_YEAR.us, 2)} an hour before tax, at 40 hours a week for 52 weeks.`,
            },
        {
          q: `How much is ${name} a month after tax?`,
          a: `About ${usd(monthly, 2)} a month, or ${usd(result.net / 26, 2)} every two weeks, for a single filer in ${year} before state tax.`,
        },
        ...(["CA", "TX", "NY"] as const).map((code) => {
          const there = takeHome(gross, { state: code });
          const note = {
            CA: `${usd(there.state)} a year of California income tax (before state disability insurance)`,
            TX: "no state income tax",
            NY: `${usd(there.state)} a year of New York State income tax (before New York City or Yonkers tax)`,
          }[code];
          return {
            q: `How much is ${name} after tax in ${usStates.rules[code].name}?`,
            a: `About ${usd(there.net / 12)} a month for a single filer, after federal tax, Social Security, Medicare and ${note}.`,
          };
        }),
        {
          q: `How much federal tax do you pay on ${name}?`,
          a: `About ${usd(result.federal)} of federal income tax, plus ${usd(result.socialSecurity + result.medicare)} of Social Security and Medicare.`,
        },
      ]}
      calculator={
        <UsPayCalculator
          defaultYear={year}
          defaultSalary={query.value}
          defaultMode={query.kind === "hourly" ? "hourly" : "salary"}
          defaultPretax={0}
        />
      }
      figures={[figures.meta, usStates.meta]}
    />
  );
}
