import { ToolPage } from "@/components/tool-page";
import { UsSalesTaxCalculator } from "@/components/tools/us-sales-tax";
import { salesTaxRate, usSalesTax } from "@/lib/figures";
import { num } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

// Re-rendered daily, so a rate that changes on a set date changes by itself.
export const revalidate = 86400;

export function generateMetadata() {
  const year = new Date().getUTCFullYear();
  return pageMeta({
    title: `US Sales Tax Calculator ${year}: Add or Remove Tax by State`,
    description: `Work out sales tax on any price, or take it out of a total. State rates for all 50 states and DC in ${year}, plus your city or county rate.`,
    path: "/tools/us-sales-tax-calculator",
  });
}

const faqs = [
  {
    q: "How do I work out sales tax backwards?",
    a: "Divide the total by 1 plus the rate. At 7.25%, divide by 1.0725: a $107.25 total was $100 before tax. Taking 7.25% off the total gives the wrong answer.",
  },
  {
    q: "Which states have no sales tax?",
    a: "Alaska, Delaware, Montana, New Hampshire and Oregon have no statewide sales tax. Many Alaska towns and some Montana resort towns charge their own.",
  },
  {
    q: "Is the state rate the whole rate?",
    a: "Often not. Cities and counties can add their own, so the rate on your receipt may be higher. Enter it in the city and county box.",
  },
  {
    q: "Which state has the highest state rate?",
    a: "California, at 7.25%, which includes a 1.25% local tax charged across the whole state. Indiana, Mississippi, Rhode Island and Tennessee follow at 7%.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="us-sales-tax-calculator"
      lede="Add sales tax to a price or take it out of a total, with the state rate filled in for all 50 states and Washington, DC."
      tool={<UsSalesTaxCalculator />}
      faqs={faqs}
      figures={[usSalesTax.meta]}
      guide={
        <>
          <h2>Sales tax by state</h2>
          <p>State rates only, before any city or county tax, except where a note says otherwise.</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">State</th>
                  <th scope="col">Rate</th>
                  <th scope="col">Note</th>
                </tr>
              </thead>
              <tbody>
                {usSalesTax.states.map((s) => (
                  <tr key={s.code}>
                    <td>{s.name}</td>
                    <td>{num(salesTaxRate(s), 3)}%</td>
                    <td>{s.note ?? (s.next ? `${num(s.next.rate, 3)}% from ${s.next.from}` : "")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      }
    />
  );
}
