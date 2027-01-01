import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { HourlySalaryCalculator } from "@/components/tools/hourly-salary";
import { num } from "@/lib/format";
import { hourlySlug, usHourly } from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Hourly to Salary Calculator: Yearly, Monthly and Weekly Pay",
  description: "Turn an hourly rate into a yearly, monthly and weekly salary, or a salary into an hourly rate.",
  path: "/tools/hourly-to-salary-calculator",
});

const faqs = [
  {
    q: "How many working hours are in a year?",
    a: "2,080 at 40 hours a week for 52 weeks, or 1,950 at 37.5 hours.",
  },
  {
    q: "Should I count holidays?",
    a: "Keep 52 weeks if your holidays are paid. If you are not paid for time off, lower the paid weeks.",
  },
  {
    q: "Is this before or after tax?",
    a: "Before tax. The salary after tax pages show take-home pay for the UK, US and Australia.",
  },
];

const guideRates = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

export default function Page() {
  return (
    <ToolPage
      slug="hourly-to-salary-calculator"
      lede="Enter an hourly rate to see what it pays a year, a month and a week, or start from a salary."
      tool={<HourlySalaryCalculator />}
      faqs={faqs}
      guide={
        <>
          <h2>Hourly rate to yearly salary</h2>
          <p>Multiply the rate by the hours in a week and by the paid weeks in a year. At 40 hours and 52 weeks:</p>
          <ul>
            {guideRates.map((rate) => (
              <li key={rate}>
                {usHourly.includes(rate) ? <Link href={`/salary/us/${hourlySlug(rate)}`}>${rate} an hour</Link> : `$${rate} an hour`}{" "}
                is ${num(rate * 2080, 0)} a year
              </li>
            ))}
          </ul>
          <p>
            For take-home pay after tax, see <Link href="/salary">salary after tax</Link>.
          </p>
        </>
      }
    />
  );
}
