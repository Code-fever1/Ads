import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { UsPayCalculator } from "@/components/tools/us-pay";
import { currentUsYear, usStates, usYears } from "@/lib/figures";
import { pageMeta } from "@/lib/seo";

// Re-rendered daily, so the default tax year switches on January 1 by itself.
export const revalidate = 86400;

export function generateMetadata() {
  const current = currentUsYear().year;
  // This year and any later one we already hold, e.g. "2026 & 2027", then "2027".
  const years = usYears.filter((y) => y.year >= current).map((y) => y.year).join(" & ");
  return pageMeta({
    title: `US Paycheck Calculator ${years}: Take-Home Pay After Taxes`,
    description: `Estimate your take-home pay per paycheck after federal income tax, Social Security, Medicare, 401(k) and state tax, with the IRS ${years} brackets.`,
    path: "/tools/us-paycheck-calculator",
  });
}

const faqs = [
  {
    q: "What are the 2027 federal tax brackets?",
    a: "For single filers in 2027: 10% up to $12,800 of taxable income, 12% up to $52,025, 22% up to $109,125, 24% up to $208,325, 32% up to $264,550, 35% up to $661,375 and 37% above. The standard deduction is $16,600 for single filers and $33,200 for married couples filing jointly.",
  },
  {
    q: "How much is taken out for Social Security and Medicare?",
    a: "Social Security is 6.2% of wages up to the yearly wage base ($184,500 in 2026, $192,300 in 2027). Medicare is 1.45% of all wages, plus an extra 0.9% on wages over $200,000 for single filers ($250,000 for married filing jointly).",
  },
  {
    q: "Does a 401(k) lower my taxes?",
    a: "Traditional 401(k) contributions come out before federal income tax, and in most states before state tax too, so they lower your taxable income. They don't reduce Social Security or Medicare tax. Roth 401(k) contributions are taxed now and grow tax-free.",
  },
  {
    q: "Which states have no income tax on wages?",
    a: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming. Pick your state in the calculator and no state tax is taken.",
  },
  {
    q: "Why is this different from my actual paycheck?",
    a: "Your employer withholds based on your W-4, which may include extra withholding, dependents or other income. Health insurance and other pre-tax benefits also reduce your check. Use this as a planning estimate.",
  },
];

export default function Page() {
  const current = currentUsYear();
  return (
    <ToolPage
      slug="us-paycheck-calculator"
      lede="See how much of each paycheck you keep after federal income tax, Social Security, Medicare, your 401(k) and state tax. Uses the IRS figures for 2026 and 2027."
      tool={<UsPayCalculator defaultYear={current.year} />}
      faqs={faqs}
      figures={[...usYears.map((y) => y.meta), usStates.meta]}
      guide={
        <>
          <h2>How take-home pay is calculated</h2>
          <ol>
            <li>
              <strong>Pre-tax savings</strong> such as a traditional 401(k) come off your gross pay.
            </li>
            <li>
              <strong>The standard deduction</strong> is subtracted to get federal taxable income. In{" "}
              {current.year} it is ${current.standardDeduction.single.toLocaleString("en-US")} for single filers.
            </li>
            <li>
              <strong>Federal income tax</strong> is charged in brackets from 10% to 37%. Only the income inside
              each bracket is taxed at that bracket&apos;s rate.
            </li>
            <li>
              <strong>FICA</strong>: 6.2% Social Security up to the wage base, plus 1.45% Medicare.
            </li>
            <li>
              <strong>State tax</strong>: worked out for {usStates.codes.length} states, from each tax office&apos;s own
              figures. For other states, enter your rate.
            </li>
          </ol>

          <h2>Marginal and effective tax rates</h2>
          <p>
            Moving into a higher bracket never lowers your take-home pay, because the higher rate applies only to
            the dollars above the threshold. Your effective rate, total federal tax divided by gross pay, is
            always lower than your top bracket. The calculator shows it under the table.
          </p>

          <h2>Paychecks in a new year</h2>
          <p>
            Brackets and the standard deduction rise with inflation each January, and the Social Security wage
            base goes up too. If you earn more than the wage base, Social Security stops being withheld for the
            rest of the year, so your last few paychecks get bigger.
          </p>
          <h2>Common salaries after tax</h2>
          <ul>
            <li>
              <Link href="/salary/us/40000-after-tax">$40,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/50000-after-tax">$50,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/60000-after-tax">$60,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/75000-after-tax">$75,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/80000-after-tax">$80,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/100000-after-tax">$100,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/120000-after-tax">$120,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/us/150000-after-tax">$150,000 after tax</Link>
            </li>
          </ul>
        </>
      }
    />
  );
}
