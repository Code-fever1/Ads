import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { tools } from "@/lib/tools";

export const metadata = pageMeta({
  title: "About Toolfolio",
  description:
    "Who builds Toolfolio, where the tax and pay figures come from, how results are checked and how the site is paid for.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="prose">
      <h1>About Toolfolio</h1>
      <p>
        Toolfolio is a set of {tools.length} free calculators and browser tools. It is built and maintained by
        Alijah as an independent project.
      </p>

      <h2>Where the figures come from</h2>
      <p>
        Tax, pay and gratuity rules are taken from official publications such as the IRS, GOV.UK, the Australian
        Taxation Office and the UAE government. Each calculator lists its sources and the date they were last
        checked. When a set of figures is due to change, the page says so.
      </p>

      <h2>What the results are</h2>
      <p>
        Results are estimates for planning. They are not tax, legal or financial advice, and your payslip, lender
        or tax office has the final figure.
      </p>

      <h2>Your data</h2>
      <p>
        The calculators and file tools run in your browser. What you type and the files you choose are not sent to
        us. See <Link href="/privacy">Privacy</Link> for analytics and cookies.
      </p>

      <h2>How the site is paid for</h2>
      <p>
        The site may show ads. Advertisers cannot change a result, a figure or the order of tools. See{" "}
        <Link href="/disclosure">Ads</Link>.
      </p>

      <h2>Found a mistake?</h2>
      <p>
        <Link href="/contact">Tell us</Link> which page it is on and, if you can, link the official source.
      </p>
    </main>
  );
}
