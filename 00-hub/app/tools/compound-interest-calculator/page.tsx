import { ToolPage } from "@/components/tool-page";
import { CompoundInterestCalculator } from "@/components/tools/compound";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Compound Interest Calculator with Monthly Deposits",
  description:
    "See how your savings or investments grow with compound interest and regular monthly deposits. Year-by-year chart and table, daily to yearly compounding.",
  path: "/tools/compound-interest-calculator",
});

const faqs = [
  {
    q: "What is compound interest?",
    a: "Compound interest is interest earned on your interest. Each period, the interest is added to the balance, so the next period's interest is calculated on a bigger amount. Over long periods this makes growth speed up.",
  },
  {
    q: "What is the compound interest formula?",
    a: "For a single deposit, A = P(1 + r/n)^(nt), where P is the starting amount, r the yearly rate, n how many times a year interest is added, and t the number of years. This calculator also adds a deposit at the end of every month.",
  },
  {
    q: "Does compounding daily make a big difference?",
    a: "Less than most people expect. At 5% a year, daily compounding gives an effective rate of about 5.13%, against 5.12% for monthly. The rate and how long you save matter far more.",
  },
  {
    q: "What is the rule of 72?",
    a: "Divide 72 by the yearly rate to estimate how many years it takes money to double. At 6%, that's about 12 years.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="compound-interest-calculator"
      lede="See what your savings, ISA, 401(k) or super could be worth, with interest compounding and a deposit every month."
      tool={<CompoundInterestCalculator />}
      faqs={faqs}
      guide={
        <>
          <h2>How to use it</h2>
          <p>
            Enter what you have now, what you plan to add each month, the yearly interest rate or expected
            return, and how many years you&apos;ll save. The chart shows how much of the final balance comes from
            your own deposits and how much from interest. Over 20 or 30 years, interest often ends up larger than
            everything you put in.
          </p>

          <h2>Why starting early matters</h2>
          <p>
            Time does most of the work. Saving 300 a month at 6% for 30 years gives roughly 300,000, while the
            same deposits for 20 years give about 139,000. The extra ten years of deposits add 36,000; the rest is
            compound growth. Try it above by changing the years.
          </p>

          <h2>Choosing a realistic rate</h2>
          <ul>
            <li>Savings accounts pay a fixed or variable rate set by the bank.</li>
            <li>
              Stock-market returns vary from year to year and can be negative. Long-term averages are only a guide.
            </li>
            <li>Inflation reduces what the final amount can buy. Subtract about 2 to 3 points for a rough real return.</li>
          </ul>
        </>
      }
    />
  );
}
