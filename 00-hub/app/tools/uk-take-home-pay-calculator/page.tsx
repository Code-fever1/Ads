import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { UkPayCalculator } from "@/components/tools/uk-pay";
import { uk2026 } from "@/lib/figures";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "UK Take-Home Pay Calculator 2026/27: Salary After Tax & NI",
  description:
    "Work out your UK take-home pay for the 2026/27 tax year: Income Tax, National Insurance, student loan and pension, for England, Wales, Northern Ireland and Scotland.",
  path: "/tools/uk-take-home-pay-calculator",
});

const faqs = [
  {
    q: "What is the Personal Allowance for 2026/27?",
    a: "£12,570. It falls by £1 for every £2 of income over £100,000, so it's gone completely at £125,140.",
  },
  {
    q: "How much National Insurance do employees pay in 2026/27?",
    a: "Category A employees pay 8% on earnings between £12,570 and £50,270 a year, and 2% on everything above £50,270.",
  },
  {
    q: "Why is my take-home lower in Scotland?",
    a: "Scotland sets its own Income Tax bands, with six rates from 19% to 48%. On 2026/27 rates, people earning more than about £34,000 pay more Income Tax than in the rest of the UK, and those earning less pay slightly less.",
  },
  {
    q: "Does salary sacrifice save National Insurance?",
    a: "Yes. With salary sacrifice your contractual pay falls, so you save both Income Tax and National Insurance on the amount. With a standard net-pay pension you save Income Tax only.",
  },
  {
    q: "Why might my payslip differ from this?",
    a: "Your tax code may not be 1257L, you might have benefits in kind or underpaid tax being collected, or your pay may vary month to month. This calculator assumes the same pay for the whole year.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="uk-take-home-pay-calculator"
      lede="Enter your salary to see what you'll take home each month after Income Tax, National Insurance, student loan and pension, using the official 2026/27 rates."
      tool={<UkPayCalculator />}
      faqs={faqs}
      figures={[uk2026.meta]}
      guide={
        <>
          <h2>How your UK take-home pay is worked out</h2>
          <p>
            Your employer deducts tax through PAYE before paying you. This calculator follows the same steps for
            the 2026/27 tax year, which runs from 6 April 2026 to 5 April 2027.
          </p>
          <ol>
            <li>
              <strong>Pension</strong> comes off first if it&apos;s a net-pay or salary-sacrifice scheme.
            </li>
            <li>
              <strong>Income Tax</strong> is charged on income above your Personal Allowance of £12,570: 20% on
              the next £37,700, 40% up to £125,140 and 45% above that. Scotland uses its own six bands.
            </li>
            <li>
              <strong>National Insurance</strong> is 8% between £12,570 and £50,270, then 2%.
            </li>
            <li>
              <strong>Student loans</strong> take 9% of pay above your plan&apos;s threshold (Plan 2: £29,385), and
              Postgraduate Loans 6% above £21,000.
            </li>
          </ol>

          <h2>The £100,000 tax trap</h2>
          <p>
            Between £100,000 and £125,140 you lose £1 of Personal Allowance for every £2 you earn, which
            creates an effective tax rate of 60% (plus 2% National Insurance) on that slice. Paying more into your
            pension is the usual way to bring your adjusted income back below £100,000. Try raising the pension
            percentage above to see the effect.
          </p>

          <h2>Thresholds are frozen</h2>
          <p>
            The Personal Allowance and higher-rate threshold have been frozen for several years, so pay rises
            pull more income into higher bands. That&apos;s why it&apos;s worth checking your take-home again after
            every pay rise.
          </p>
          <h2>Common salaries after tax</h2>
          <ul>
            <li>
              <Link href="/salary/uk/25000-after-tax">£25,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/30000-after-tax">£30,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/35000-after-tax">£35,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/40000-after-tax">£40,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/50000-after-tax">£50,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/60000-after-tax">£60,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/70000-after-tax">£70,000 after tax</Link>
            </li>
            <li>
              <Link href="/salary/uk/100000-after-tax">£100,000 after tax</Link>
            </li>
          </ul>
        </>
      }
    />
  );
}
