import { notFound } from "next/navigation";
import { SalaryPage } from "@/components/salary-page";
import { UkPayCalculator } from "@/components/tools/uk-pay";
import { uk2026 } from "@/lib/figures";
import { money } from "@/lib/format";
import { bandSlices, ukTakeHome, type UkPlan } from "@/lib/pay";
import {
  HOURS_A_YEAR,
  hourlySlug,
  neighbours,
  parseSalarySlug,
  salarySlug,
  ukHourly,
  ukSalaries,
} from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return [...ukSalaries.map(salarySlug), ...ukHourly.map(hourlySlug)].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const gbp = (v: number, decimals = 0) => money(v, "GBP", decimals);

function takeHome(gross: number, extra: Partial<Parameters<typeof ukTakeHome>[0]> = {}) {
  return ukTakeHome({
    gross,
    scotland: false,
    pensionPct: 0,
    salarySacrifice: false,
    plan: "none" as UkPlan,
    postgrad: false,
    ...extra,
  });
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const query = parseSalarySlug("uk", slug);
  if (!query) notFound();
  const name = query.kind === "salary" ? gbp(query.value) : `${gbp(query.value)} an hour`;
  return { slug, query, name, result: takeHome(query.gross) };
}

export async function generateMetadata({ params }: Props) {
  const { slug, query, name, result } = await load(params);
  const yearly = query.kind === "hourly" ? `, or ${gbp(query.gross)} a year,` : " a year";
  return pageMeta({
    title: `${query.kind === "hourly" ? `${gbp(query.value)} an Hour` : name} After Tax (${uk2026.year}): ${gbp(result.takeHome / 12)} a Month`,
    description: `${name}${yearly} is ${gbp(result.takeHome / 12)} a month take-home in ${uk2026.year} after Income Tax and National Insurance. Scotland, pension and student loan figures included.`,
    path: `/salary/uk/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug, query, name, result } = await load(params);
  const { gross } = query;
  const monthly = result.takeHome / 12;
  const keptOf100 = takeHome(gross + 100).takeHome - result.takeHome;
  const rise = takeHome(gross + 1000).takeHome - result.takeHome;
  const withPension = takeHome(gross, { pensionPct: 5 });
  const scotland = takeHome(gross, { scotland: true });

  const slices = bandSlices(result.taxable, uk2026.rUK);
  const bandNames: Record<number, string> = { 0.2: "Basic rate 20%", 0.4: "Higher rate 40%", 0.45: "Additional rate 45%" };
  const bands = [
    { label: "Personal Allowance 0%", amount: Math.min(gross, result.allowance), tax: 0 },
    ...slices.map((s) => ({ label: bandNames[s.rate], amount: s.amount, tax: s.tax })),
  ];

  const higherStart = uk2026.personalAllowance + uk2026.rUK[0].upTo;
  const facts = [
    `Income Tax and National Insurance take ${(((result.incomeTax + result.ni) / gross) * 100).toFixed(1)}% of this pay.`,
    gross < higherStart
      ? `You are ${gbp(higherStart - gross)} below the ${gbp(higherStart)} higher-rate threshold.`
      : `${gbp(gross - higherStart)} of this pay is above the ${gbp(higherStart)} higher-rate threshold.`,
    `Of your next ${gbp(100)}, you keep ${gbp(keptOf100)}. A ${gbp(1000)} pay rise adds ${gbp(rise)} a year.`,
    ...(gross > uk2026.taperStart && gross < 125140
      ? ["You are in the band where the Personal Allowance is being withdrawn, so this slice is taxed far more heavily."]
      : []),
    ...(result.allowance === 0 ? ["At this level there is no Personal Allowance: every pound is taxable."] : []),
    `A 5% net-pay pension puts ${gbp(gross * 0.05)} a year into your pot and lowers take-home by ${gbp((result.takeHome - withPension.takeHome) / 12)} a month.`,
  ];

  const list = query.kind === "salary" ? ukSalaries : ukHourly;
  const toSlug = query.kind === "salary" ? salarySlug : hourlySlug;

  return (
    <SalaryPage
      path={`/salary/uk/${slug}`}
      currency="GBP"
      h1={`${name} after tax`}
      answer={
        query.kind === "hourly"
          ? `${name} is ${gbp(gross)} a year on 37.5 hours a week. After Income Tax and National Insurance you take home about ${gbp(monthly)} a month in the ${uk2026.year} tax year.`
          : `A ${name} salary is about ${gbp(monthly)} a month after Income Tax and National Insurance in the ${uk2026.year} tax year.`
      }
      lines={[
        { label: "Gross pay", yearly: gross },
        { label: "Income Tax", yearly: -result.incomeTax },
        { label: "National Insurance", yearly: -result.ni },
        { label: "Take-home pay", yearly: result.takeHome },
      ]}
      hoursAYear={HOURS_A_YEAR.uk}
      assumptions="England, Wales or Northern Ireland, tax code 1257L, no pension or student loan. Hourly figures assume 37.5 hours a week."
      bandsTitle={`Income Tax by band (${uk2026.year})`}
      bands={bands}
      variants={[
        { label: "Living in Scotland", takeHome: scotland.takeHome },
        { label: "5% net-pay pension", takeHome: withPension.takeHome },
        { label: "Student loan Plan 1", takeHome: takeHome(gross, { plan: "plan1" }).takeHome },
        { label: "Student loan Plan 2", takeHome: takeHome(gross, { plan: "plan2" }).takeHome },
        { label: "Student loan Plan 4", takeHome: takeHome(gross, { plan: "plan4", scotland: true }).takeHome },
        { label: "Student loan Plan 5", takeHome: takeHome(gross, { plan: "plan5" }).takeHome },
        { label: "Postgraduate Loan", takeHome: takeHome(gross, { postgrad: true }).takeHome },
      ]}
      facts={facts}
      nearby={neighbours(list, query.value).map((v) => ({
        label: query.kind === "salary" ? gbp(v) : `${gbp(v)} an hour`,
        href: `/salary/uk/${toSlug(v)}`,
        takeHome: takeHome(query.kind === "salary" ? v : v * HOURS_A_YEAR.uk).takeHome,
        current: v === query.value,
      }))}
      faqs={[
        {
          q: `How much is ${name} a month after tax?`,
          a: `About ${gbp(monthly, 2)} a month in ${uk2026.year}, or ${gbp(result.takeHome / 52, 2)} a week, for someone in England, Wales or Northern Ireland with no pension or student loan.`,
        },
        {
          q: `How much tax do you pay on ${name}?`,
          a: `About ${gbp(result.incomeTax)} of Income Tax and ${gbp(result.ni)} of National Insurance a year.`,
        },
        {
          q: `What is ${name} after tax in Scotland?`,
          a: `About ${gbp(scotland.takeHome / 12)} a month, because Scotland has its own Income Tax bands.`,
        },
      ]}
      calculator={
        <UkPayCalculator
          defaultSalary={query.value}
          defaultPeriod={query.kind === "hourly" ? "hour" : "year"}
          defaultPension={0}
        />
      }
      figures={[uk2026.meta]}
    />
  );
}
