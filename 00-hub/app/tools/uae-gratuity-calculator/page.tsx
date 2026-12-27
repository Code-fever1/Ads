import { ToolPage } from "@/components/tool-page";
import { GratuityCalculator } from "@/components/tools/gratuity";
import { uaeGratuity } from "@/lib/figures";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "UAE Gratuity Calculator: End of Service Benefits in Dubai & the UAE",
  description:
    "Calculate your end-of-service gratuity under the UAE Labour Law: 21 days' basic pay for each of the first five years and 30 days for each year after.",
  path: "/tools/uae-gratuity-calculator",
});

const faqs = [
  {
    q: "How is gratuity calculated in the UAE?",
    a: "Private-sector employees who complete at least one year of continuous service get 21 days' basic salary for each of the first five years and 30 days' basic salary for each year after that. Part years count in proportion, and the total can't exceed two years' wage.",
  },
  {
    q: "Is gratuity based on basic or gross salary?",
    a: "On your last basic salary. Housing, transport and other allowances are not included unless your contract says otherwise.",
  },
  {
    q: "Do I lose gratuity if I resign?",
    a: "Under the current Labour Law, gratuity no longer depends on whether you resign or are let go, as long as you have completed one year of service. Your employer must pay it within 14 days of the contract ending.",
  },
  {
    q: "Does unpaid leave count?",
    a: "No. Days of unpaid absence are taken out of your service period before the gratuity is calculated.",
  },
  {
    q: "Does this apply in DIFC, ADGM or to UAE nationals?",
    a: "No. DIFC and ADGM have their own employment laws and many employers there pay into savings plans instead. UAE nationals in the private sector are covered by the pension and social security law.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="uae-gratuity-calculator"
      lede="Work out the end-of-service gratuity your employer owes you under the UAE Labour Law, from your basic salary and dates of service."
      tool={<GratuityCalculator />}
      faqs={faqs}
      figures={[uaeGratuity.meta]}
      guide={
        <>
          <h2>The gratuity formula</h2>
          <p>
            The UAE Labour Law (Federal Decree-Law No. 33 of 2021) sets the end-of-service benefit for
            private-sector employees:
          </p>
          <ul>
            <li>
              <strong>Less than one year:</strong> no gratuity.
            </li>
            <li>
              <strong>Years one to five:</strong> 21 days of basic pay for each year.
            </li>
            <li>
              <strong>After five years:</strong> 30 days of basic pay for each extra year.
            </li>
            <li>
              <strong>Limit:</strong> the total can&apos;t be more than two years&apos; pay.
            </li>
          </ul>

          <h2>A worked example</h2>
          <p>
            Say your basic salary is AED 8,000 a month and you worked for 7 years. One day&apos;s pay is
            8,000 ÷ 30 = AED 266.67. The first five years give 5 × 21 × 266.67 = AED 28,000. The next two give
            2 × 30 × 266.67 = AED 16,000. Your gratuity is AED 44,000.
          </p>

          <h2>Check your contract</h2>
          <p>
            This calculator treats one day&apos;s pay as your monthly basic salary divided by 30, which is the
            common approach. Some employers use a 365-day year instead, and your contract can be more generous
            than the law. If your employer&apos;s figure differs a lot, ask for their working, and you can raise a
            complaint with the Ministry of Human Resources and Emiratisation (MOHRE).
          </p>
        </>
      }
    />
  );
}
