import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { au2026, currentUsYear, uk2026 } from "@/lib/figures";
import { money } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { auTakeHome, ukTakeHome, usTakeHome } from "@/lib/pay";
import { auSalaries, hourlySlug, salarySlug, ukHourly, ukSalaries, usHourly, usSalaries } from "@/lib/salaries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Salary After Tax: UK, US and Australia",
  description:
    "What a salary or hourly rate is worth after tax in the UK, US and Australia, with monthly and weekly take-home for common amounts.",
  path: "/salary",
});

function Grid({ items }: { items: { href: string; label: string; monthly: string }[] }) {
  return (
    <ul className="link-grid">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="link-card">
            <strong>{item.label}</strong>
            <span>{item.monthly} a month</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SalaryIndex() {
  const year = currentUsYear().year;
  const gbp = (v: number) => money(v, "GBP", 0);
  const usd = (v: number) => money(v, "USD", 0);
  const aud = (v: number) => money(v, "AUD", 0);
  const ukNet = (gross: number) =>
    ukTakeHome({ gross, scotland: false, pensionPct: 0, salarySacrifice: false, plan: "none", postgrad: false })
      .takeHome;
  const usNet = (gross: number) =>
    usTakeHome({ year, gross, status: "single", pretaxPct: 0, statePct: 0 }).net;

  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Pay after tax", path: "/salary" },
        ])}
      />
      <header className="tool-head">
        <h1>Salary after tax</h1>
        <p className="lede">
          Pick an amount to see what it pays you each month after tax, with the full breakdown. For your own
          figures, use the <Link href="/tools/uk-take-home-pay-calculator">UK</Link>,{" "}
          <Link href="/tools/us-paycheck-calculator">US</Link> or{" "}
          <Link href="/tools/australia-pay-calculator">Australian</Link> calculator.
        </p>
      </header>

      <p>
        Not sure what a job pays? See <Link href="/salary/uk/jobs">UK pay by job</Link> or{" "}
        <Link href="/salary/us/jobs">US pay by job</Link>.
      </p>

      <h2>UK salaries ({uk2026.year})</h2>
      <Grid
        items={ukSalaries.map((s) => ({ href: `/salary/uk/${salarySlug(s)}`, label: gbp(s), monthly: gbp(ukNet(s) / 12) }))}
      />
      <h2>UK hourly rates</h2>
      <Grid
        items={ukHourly.map((r) => ({
          href: `/salary/uk/${hourlySlug(r)}`,
          label: `${gbp(r)} an hour`,
          monthly: gbp(ukNet(r * 37.5 * 52) / 12),
        }))}
      />

      <h2>US salaries ({year}, before state tax)</h2>
      <Grid
        items={usSalaries.map((s) => ({ href: `/salary/us/${salarySlug(s)}`, label: usd(s), monthly: usd(usNet(s) / 12) }))}
      />
      <h2>US hourly rates</h2>
      <Grid
        items={usHourly.map((r) => ({
          href: `/salary/us/${hourlySlug(r)}`,
          label: `${usd(r)} an hour`,
          monthly: usd(usNet(r * 40 * 52) / 12),
        }))}
      />

      <h2>Australian salaries ({au2026.year})</h2>
      <Grid
        items={auSalaries.map((s) => ({
          href: `/salary/au/${salarySlug(s)}`,
          label: aud(s),
          monthly: aud(auTakeHome(s).net / 12),
        }))}
      />
    </main>
  );
}
