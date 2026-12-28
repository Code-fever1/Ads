import { ToolPage } from "@/components/tool-page";
import { AgeCalculator } from "@/components/tools/age-calculator";
import { isoDate } from "@/lib/dates";
import { today } from "@/lib/events";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Age Calculator: Exact Age in Years, Months and Days",
  description:
    "Work out your exact age from your date of birth, the day of the week you were born, days old and days until your next birthday.",
  path: "/tools/age-calculator",
});

const faqs = [
  {
    q: "How is age calculated?",
    a: "Full years first, then full months, then the days left over, counted on the calendar.",
  },
  {
    q: "What if I was born on 29 February?",
    a: "In years without a 29 February this calculator shows the next birthday as 1 March.",
  },
  {
    q: "Is my date of birth stored?",
    a: "No. The calculation runs in your browser and nothing is sent to us.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="age-calculator"
      lede="Enter a date of birth to get the exact age today, or on any other date."
      tool={<AgeCalculator serverDate={isoDate(today())} />}
      faqs={faqs}
      guide={
        <>
          <h2>Age on a particular date</h2>
          <p>
            Forms, school admissions and ticket prices often ask for your age on a set date, not today. Change the
            &quot;Age on&quot; field to that date.
          </p>
        </>
      }
    />
  );
}
