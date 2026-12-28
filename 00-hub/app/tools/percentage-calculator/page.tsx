import { ToolPage } from "@/components/tool-page";
import { PercentageCalculator } from "@/components/tools/percentage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Percentage Calculator: Percent Of, Increase, Decrease and Change",
  description:
    "Work out a percentage of a number, what percent one number is of another, percentage change, and add or take off a percentage.",
  path: "/tools/percentage-calculator",
});

const faqs = [
  {
    q: "How do you work out a percentage of a number?",
    a: "Divide the percentage by 100 and multiply by the number. 15% of 80 is 0.15 × 80 = 12.",
  },
  {
    q: "How is percentage change calculated?",
    a: "Take the new value minus the old value, divide by the old value and multiply by 100. From 40 to 50 is a 25% increase.",
  },
  {
    q: "Why does a 20% rise followed by a 20% fall not get back to the start?",
    a: "The fall is taken from the larger number. 100 rises to 120, and 20% of 120 is 24, leaving 96.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="percentage-calculator"
      lede="Five percentage sums on one page. Fill in the two numbers in any line."
      tool={<PercentageCalculator />}
      faqs={faqs}
      guide={
        <>
          <h2>Working backwards from a price with tax</h2>
          <p>
            To remove 20% that has already been added, divide by 1.2. Do not take 20% off: that gives a smaller
            number than the original.
          </p>
        </>
      }
    />
  );
}
