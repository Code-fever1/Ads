import { ToolPage } from "@/components/tool-page";
import { LoanCalculator } from "@/components/tools/loan";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Loan Calculator: Monthly Payment, Total Interest & Early Payoff",
  description:
    "Free loan calculator for car, personal and student loans. Get the monthly payment and total interest, and see how extra payments shorten the loan.",
  path: "/tools/loan-calculator",
});

const faqs = [
  {
    q: "What's the difference between APR and interest rate?",
    a: "The interest rate is the cost of borrowing the money. APR (annual percentage rate) adds most lender fees on top, so it's the better figure for comparing offers. Enter the APR here to see what the loan really costs.",
  },
  {
    q: "Do extra payments really save money?",
    a: "Yes, on most amortizing loans. Every extra payment goes straight to the balance, so the next month's interest is smaller. Check first that your lender doesn't charge an early repayment fee.",
  },
  {
    q: "Is this an EMI calculator?",
    a: "Yes. EMI (equated monthly instalment) is the same fixed monthly payment this calculator shows.",
  },
  {
    q: "Why is my lender's figure slightly different?",
    a: "Lenders may count days differently, add fees to the balance, or round each payment. The difference is usually a few cents to a few dollars a month.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="loan-calculator"
      lede="Find the monthly payment on a car, personal or student loan, the total interest you'll pay, and how much sooner you'd finish with extra payments."
      tool={<LoanCalculator />}
      faqs={faqs}
      guide={
        <>
          <h2>How the loan calculator works</h2>
          <p>
            Enter how much you want to borrow, the APR and the term. The calculator uses the standard
            amortization formula, so each monthly payment is the same and covers that month&apos;s interest
            plus part of the balance. Add an extra monthly amount to see how many months you&apos;d save and how
            much interest you&apos;d avoid.
          </p>

          <h2>Comparing loan offers</h2>
          <p>
            Two loans with the same payment can cost very different amounts. A longer term lowers the payment
            but adds interest. When you compare offers, look at the <strong>total you repay</strong>, not just the
            monthly figure. For example, $25,000 at 7.9% costs about $5,300 in interest over five years, but
            about $7,600 over seven.
          </p>

          <h2>Before you sign</h2>
          <ul>
            <li>Ask whether the rate is fixed or variable.</li>
            <li>Check for origination, arrangement or early repayment fees.</li>
            <li>Make sure the payment fits your budget even if your income dips for a few months.</li>
          </ul>
        </>
      }
    />
  );
}
