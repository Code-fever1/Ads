import { notFound } from "next/navigation";
import { SalaryPage } from "@/components/salary-page";
import { AuPayCalculator } from "@/components/tools/au-pay";
import { au2026 } from "@/lib/figures";
import { money } from "@/lib/format";
import { auTakeHome, bandSlices } from "@/lib/pay";
import { auSalaries, HOURS_A_YEAR, neighbours, parseSalarySlug, salarySlug } from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return auSalaries.map((s) => ({ slug: salarySlug(s) }));
}

type Props = { params: Promise<{ slug: string }> };

const aud = (v: number, decimals = 0) => money(v, "AUD", decimals);

async function load(params: Props["params"]) {
  const { slug } = await params;
  const query = parseSalarySlug("au", slug);
  if (!query) notFound();
  return { slug, gross: query.gross, name: aud(query.gross), result: auTakeHome(query.gross) };
}

export async function generateMetadata({ params }: Props) {
  const { slug, name, result } = await load(params);
  return pageMeta({
    title: `${name} After Tax in Australia (${au2026.year}): ${aud(result.net / 12)} a Month`,
    description: `A ${name} salary is ${aud(result.net / 12)} a month or ${aud(result.net / 26)} a fortnight after income tax and the Medicare levy in ${au2026.year}, plus super on top.`,
    path: `/salary/au/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug, gross, name, result } = await load(params);
  const monthly = result.net / 12;
  const superAmount = gross * au2026.superGuarantee;
  const keptOf100 = auTakeHome(gross + 100).net - result.net;
  const rise = auTakeHome(gross + 1000).net - result.net;
  const inclusive = auTakeHome(gross / (1 + au2026.superGuarantee));
  const sacrificed = auTakeHome(gross * 0.95);

  const bands = bandSlices(gross, au2026.brackets).map((s) => ({
    label: `${Math.round(s.rate * 100)}% bracket`,
    amount: s.amount,
    tax: s.tax,
  }));

  const facts = [
    `Income tax and the Medicare levy take ${(((result.incomeTax + result.medicare) / gross) * 100).toFixed(1)}% of this salary.`,
    `Of your next ${aud(100)}, you keep ${aud(keptOf100)}. A ${aud(1000)} pay rise adds ${aud(rise)} a year.`,
    result.lito > 0
      ? `The low income tax offset takes ${aud(result.lito)} off the tax shown by band.`
      : "Your income is too high for the low income tax offset.",
    `Your employer pays ${aud(superAmount)} of super (12%) on top, so the package is worth ${aud(gross + superAmount)}.`,
  ];

  return (
    <SalaryPage
      path={`/salary/au/${slug}`}
      currency="AUD"
      h1={`${name} after tax in Australia`}
      answer={`A ${name} salary is about ${aud(monthly)} a month, or ${aud(result.net / 26)} a fortnight, after income tax and the Medicare levy in ${au2026.year}.`}
      lines={[
        { label: "Salary", yearly: gross },
        { label: "Income tax (after offset)", yearly: -result.incomeTax },
        { label: "Medicare levy", yearly: -result.medicare },
        { label: "Take-home pay", yearly: result.net },
      ]}
      hoursAYear={HOURS_A_YEAR.au}
      assumptions="Australian resident for tax, salary excluding super, no HELP debt. Hourly figures assume 38 hours a week. Medicare levy thresholds are the latest published."
      bandsTitle={`Income tax by bracket (${au2026.year})`}
      bands={bands}
      variants={[
        { label: `${name} including super`, takeHome: inclusive.net },
        { label: "Salary sacrificing 5% into super", takeHome: sacrificed.net },
      ]}
      facts={facts}
      nearby={neighbours(auSalaries, gross).map((v) => ({
        label: aud(v),
        href: `/salary/au/${salarySlug(v)}`,
        takeHome: auTakeHome(v).net,
        current: v === gross,
      }))}
      faqs={[
        {
          q: `How much is ${name} a fortnight after tax?`,
          a: `About ${aud(result.net / 26, 2)} a fortnight in ${au2026.year}.`,
        },
        {
          q: `How much tax do you pay on ${name}?`,
          a: `About ${aud(result.incomeTax)} of income tax and ${aud(result.medicare)} of Medicare levy a year.`,
        },
        {
          q: `Is super included in ${name}?`,
          a: `This page treats ${name} as salary before super. If your contract says the package includes super, your take-home is about ${aud(inclusive.net / 12)} a month instead.`,
        },
      ]}
      calculator={<AuPayCalculator defaultSalary={gross} />}
      figures={[au2026.meta]}
    />
  );
}
