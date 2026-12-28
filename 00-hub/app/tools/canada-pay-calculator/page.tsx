import { ToolPage } from "@/components/tool-page";
import { CaPayCalculator } from "@/components/tools/ca-pay";
import { ca2027, type CaProvinceCode } from "@/lib/figures";
import { money } from "@/lib/format";
import { canadaTakeHome } from "@/lib/pay";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Canada Take-Home Pay Calculator 2027: Salary After Tax",
  description:
    "Work out your 2027 take-home pay in every province and territory except Quebec: federal and provincial tax, CPP and EI, from the CRA formulas.",
  path: "/tools/canada-pay-calculator",
});

const faqs = [
  {
    q: "What is the CPP contribution rate for 2027?",
    a: "Employees pay 5.75% on earnings between $3,500 and $76,700, and a further 4% (CPP2) between $76,700 and $87,400.",
  },
  {
    q: "How much is EI for 2027?",
    a: "1.64% of insurable earnings up to $70,800, so at most $1,161.12 for the year.",
  },
  {
    q: "What is the lowest federal tax rate?",
    a: "14% on taxable income up to $60,044.",
  },
  {
    q: "Does this work for Quebec?",
    a: "No. Quebec has its own income tax, pension plan and parental insurance, so it needs a different calculation.",
  },
];

const salaries = [40000, 50000, 60000, 75000, 90000, 100000, 125000];

export default function Page() {
  const c = (v: number) => money(v, "CAD", 0);
  const codes = Object.keys(ca2027.provinces) as CaProvinceCode[];
  return (
    <ToolPage
      slug="canada-pay-calculator"
      lede="Enter your salary and province to see your 2027 pay after federal and provincial tax, CPP and EI."
      tool={<CaPayCalculator />}
      faqs={faqs}
      figures={[ca2027.meta]}
      guide={
        <>
          <h2>2027 take-home pay a month by province</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Province</th>
                  {salaries.map((s) => (
                    <th key={s} scope="col">
                      {c(s)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {codes.map((code) => (
                  <tr key={code}>
                    <td>{ca2027.provinces[code].name}</td>
                    {salaries.map((s) => (
                      <td key={s}>{c(canadaTakeHome({ gross: s, province: code }).takeHome / 12)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>What is assumed</h2>
          <p>
            One employer for the whole year, only the basic personal and Canada employment amounts, and no
            dependants. Your tax return can differ because of other credits and deductions.
          </p>
        </>
      }
    />
  );
}
