import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { AuPayCalculator } from "@/components/tools/au-pay";
import { au2026 } from "@/lib/figures";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Australia Pay Calculator 2026–27: Take-Home Pay After Tax",
  description:
    "Work out your take-home pay in Australia for 2026–27 with the new 15% rate, the Medicare levy and the low income tax offset. Weekly, fortnightly and monthly.",
  path: "/tools/australia-pay-calculator",
});

const faqs = [
  {
    q: "What are the tax rates for 2026–27?",
    a: "For Australian residents: nil up to $18,200, 15% from $18,201 to $45,000, 30% to $135,000, 37% to $190,000 and 45% above $190,000. The 15% rate replaced 16% from 1 July 2026.",
  },
  {
    q: "How much is the Medicare levy?",
    a: "2% of taxable income. People on low incomes pay less or none: for 2025–26 a single person paid nothing up to $28,011 and a reduced levy up to $35,013.",
  },
  {
    q: "Is super taken out of my pay?",
    a: "Usually not. The superannuation guarantee of 12% is paid by your employer on top of your salary. If your offer is a 'total package' that includes super, tick the box so the calculator splits it out first.",
  },
  {
    q: "What is the low income tax offset?",
    a: "A reduction of up to $700 in the tax you pay if your taxable income is $37,500 or less. It phases out gradually and stops at $66,667.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="australia-pay-calculator"
      lede="Enter your salary to see your take-home pay each week, fortnight or month in 2026–27, after income tax, the Medicare levy and the low income tax offset."
      tool={<AuPayCalculator />}
      faqs={faqs}
      figures={[au2026.meta]}
      guide={
        <>
          <h2>What changed on 1 July 2026</h2>
          <p>
            The lowest tax rate, on income between $18,201 and $45,000, fell from 16% to 15%. Everyone earning
            more than $45,000 saves $268 a year compared with 2025–26, and people earning less save a smaller
            amount. The other rates and thresholds are unchanged.
          </p>

          <h2>How the calculation works</h2>
          <ol>
            <li>Income tax is worked out on your taxable income using the resident rates.</li>
            <li>The low income tax offset is subtracted, if you qualify.</li>
            <li>The 2% Medicare levy is added, with the low-income reduction applied.</li>
          </ol>
          <p>
            What&apos;s left is your take-home pay. Your employer&apos;s super contribution is shown separately
            because it goes into your fund, not your bank account.
          </p>

          <h2>When your pay might differ</h2>
          <ul>
            <li>If you have a HELP or other study loan, extra is withheld.</li>
            <li>Without private hospital cover, higher earners may owe the Medicare levy surcharge at tax time.</li>
            <li>Working holiday makers and foreign residents use different rates.</li>
          </ul>
          <h2>Common salaries after tax</h2>
          <ul>
            <li>
              <Link href="/salary/au/60000-after-tax">A$60,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/70000-after-tax">A$70,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/80000-after-tax">A$80,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/90000-after-tax">A$90,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/100000-after-tax">A$100,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/120000-after-tax">A$120,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/150000-after-tax">A$150,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/au/180000-after-tax">A$180,000 after tax</Link>
            </li>
          </ul>
        </>
      }
    />
  );
}
