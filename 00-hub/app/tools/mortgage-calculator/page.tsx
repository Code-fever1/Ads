import { ToolPage } from "@/components/tool-page";
import { MortgageCalculator } from "@/components/tools/mortgage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Mortgage Calculator: Monthly Payment with Taxes, Insurance & PMI",
  description:
    "Free mortgage calculator. See your monthly payment with property tax, insurance, HOA and PMI, total interest, and a year-by-year amortization schedule.",
  path: "/tools/mortgage-calculator",
});

const faqs = [
  {
    q: "How is a monthly mortgage payment calculated?",
    a: "The principal and interest part uses the standard amortization formula: loan × r ÷ (1 − (1 + r)^−n), where r is the monthly rate (yearly rate ÷ 12) and n is the number of monthly payments. Property tax, insurance, HOA fees and mortgage insurance are then added on top if you pay them with the mortgage.",
  },
  {
    q: "What is PMI and when do I stop paying it?",
    a: "Private mortgage insurance protects the lender when you put down less than 20% on a conventional US loan. It usually costs 0.3% to 1.5% of the loan a year. You can ask to cancel it once you owe 80% of the home's original value, and it ends automatically at 78%.",
  },
  {
    q: "Is a 15-year or 30-year mortgage better?",
    a: "A 15-year loan has a higher monthly payment but a lower rate and far less total interest. A 30-year loan keeps the payment low and leaves room in your budget. Try both terms above and compare the total interest line.",
  },
  {
    q: "Does this work for UK, Canadian and Australian mortgages?",
    a: "Yes. Pick your currency and set property tax and PMI to 0 if they don't apply. In the UK, council tax isn't paid through the mortgage. Canadian lenders compound fixed rates semi-annually, so the true payment can be slightly lower than this monthly-compounding estimate.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="mortgage-calculator"
      lede="Work out your monthly mortgage payment, including property tax, insurance, HOA fees and PMI, and see how much interest you'll pay over the life of the loan."
      tool={<MortgageCalculator />}
      faqs={faqs}
      guide={
        <>
          <h2>How to use the mortgage calculator</h2>
          <ol>
            <li>Enter the home price and your down payment, as a percentage or an amount.</li>
            <li>Enter the interest rate from your lender&apos;s quote and the loan term.</li>
            <li>Open &ldquo;Taxes, insurance and fees&rdquo; to add the costs that come with the house.</li>
          </ol>
          <p>
            The result updates as you type. The first figure is what leaves your account each month. Below it,
            you can see each part of the payment and a year-by-year schedule showing how the balance falls.
          </p>

          <h2>What makes up a mortgage payment</h2>
          <p>
            Lenders in the US often call the full payment <strong>PITI</strong>: principal, interest, taxes and
            insurance. Early on, most of each payment is interest. As the balance falls, more goes to principal,
            which is why the schedule shows principal growing each year.
          </p>
          <ul>
            <li>
              <strong>Principal and interest</strong> depend only on the loan amount, rate and term.
            </li>
            <li>
              <strong>Property tax</strong> varies widely. In the US it ranges from about 0.3% to over 2% of the
              home&apos;s value a year, depending on the county.
            </li>
            <li>
              <strong>Mortgage insurance</strong> applies while you borrow more than 80% of the price. Putting
              down 20% removes it.
            </li>
          </ul>

          <h2>Three ways to lower your payment</h2>
          <p>
            A larger down payment cuts both the loan and any PMI. A longer term spreads the cost but adds
            interest. Shopping between lenders matters too: on a 30-year loan, a rate that is half a point lower
            can save tens of thousands in total interest. Change the rate above by 0.5 and compare the total
            interest figure to see the difference for your loan.
          </p>
        </>
      }
    />
  );
}
