import { ToolPage } from "@/components/tool-page";
import { StampDutyCalculator } from "@/components/tools/stamp-duty";
import { sdlt } from "@/lib/figures";
import { money } from "@/lib/format";
import { stampDuty } from "@/lib/pay";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Stamp Duty Calculator: England & Northern Ireland",
  description:
    "Work out Stamp Duty Land Tax for a home mover, first-time buyer, additional property or non-UK resident, with the tax in each band.",
  path: "/tools/stamp-duty-calculator",
});

const faqs = [
  {
    q: "Do first-time buyers pay stamp duty?",
    a: "Not on the first £300,000. They pay 5% on the part from £300,001 to £500,000. Over £500,000 there is no relief and standard rates apply.",
  },
  {
    q: "What is the surcharge on a second home?",
    a: "Usually 5% of the price on top of the standard rates, for properties of £40,000 or more.",
  },
  {
    q: "Does this cover Scotland or Wales?",
    a: "No. Scotland has Land and Buildings Transaction Tax and Wales has Land Transaction Tax, with their own rates.",
  },
];

const examples = [200000, 250000, 300000, 350000, 400000, 500000, 600000, 750000, 1000000];

export default function Page() {
  const g = (v: number) => money(v, "GBP", 0);
  return (
    <ToolPage
      slug="stamp-duty-calculator"
      lede="Enter the price to see the stamp duty on a home in England or Northern Ireland, band by band."
      tool={<StampDutyCalculator />}
      faqs={faqs}
      figures={[sdlt.meta]}
      guide={
        <>
          <h2>Stamp duty on common prices</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Price</th>
                  <th scope="col">Home mover</th>
                  <th scope="col">First-time buyer</th>
                  <th scope="col">Additional property</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((price) => (
                  <tr key={price}>
                    <td>{g(price)}</td>
                    <td>{g(stampDuty({ price, firstTime: false, additional: false, nonResident: false }).total)}</td>
                    <td>{g(stampDuty({ price, firstTime: true, additional: false, nonResident: false }).total)}</td>
                    <td>{g(stampDuty({ price, firstTime: false, additional: true, nonResident: false }).total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>When you pay</h2>
          <p>
            The return and the payment are due within 14 days of completion. A solicitor or conveyancer usually
            files and pays for you and adds it to their bill.
          </p>
        </>
      }
    />
  );
}
