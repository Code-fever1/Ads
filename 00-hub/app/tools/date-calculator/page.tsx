import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { DateCalculator } from "@/components/tools/date-calculator";
import { isoDate } from "@/lib/dates";
import { today } from "@/lib/events";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Date Calculator: Days Between Two Dates, Add or Subtract Days",
  description:
    "Count the days, weeks and weekdays between two dates, or add and subtract days, weeks, months and years from a date.",
  path: "/tools/date-calculator",
});

const faqs = [
  {
    q: "Does the count include both dates?",
    a: "By default it counts the days from the start date to the end date, so Monday to Tuesday is one day. Tick 'Count the end date too' to include both.",
  },
  {
    q: "Are public holidays removed from weekdays?",
    a: "No. Weekdays are Monday to Friday. Check the holiday pages for your country and take those off.",
  },
  {
    q: "What happens if I add one month to 31 January?",
    a: "February has no 31st, so the result is the last day of February.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="date-calculator"
      lede="Find the number of days between two dates, or work out the date a number of days, weeks or months away."
      tool={<DateCalculator serverDate={isoDate(today())} />}
      faqs={faqs}
      guide={
        <>
          <h2>Counting days between dates</h2>
          <p>
            Notice periods, warranties and visa stays often depend on exactly which days are counted. Check whether
            your rule says &quot;from&quot; a date, which usually excludes it, or &quot;from and including&quot; it.
          </p>
          <p>
            For a date everyone counts down to, see the <Link href="/days-until">countdowns</Link>, and for weekdays
            that are not working days, the <Link href="/holidays">holiday pages</Link>.
          </p>
        </>
      }
    />
  );
}
