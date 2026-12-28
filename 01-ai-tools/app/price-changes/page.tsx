import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { Crumbs } from "@/components/faq";
import { priceChanges, providerName, usd } from "@/lib/api-prices";
import { formatDate } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-static";

const meta = pageMeta({
  title: "AI API Price Changes and New Models",
  description: "A dated log of AI API price rises, price cuts and newly priced models.",
  path: "/price-changes",
});

// Kept out of search until there is something to show.
export const metadata = priceChanges.length ? meta : { ...meta, robots: { index: false, follow: true } };

export default function PriceChanges() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Price changes", path: "/price-changes" },
        ])}
      />
      <Crumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Price changes", href: "/price-changes" },
        ]}
      />
      <p className="section-label">Log</p>
      <h1 className="page-title">AI API price changes</h1>
      <p className="lede">
        Every price rise, price cut and newly listed model since tracking began on 28 December 2026. Current prices
        are on <Link href="/api-pricing">API pricing</Link>.
      </p>
      {priceChanges.length ? (
        <div className="table-scroll">
          <table className="catalog price-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Model</th>
                <th>Change</th>
                <th>Input / 1M</th>
                <th>Output / 1M</th>
              </tr>
            </thead>
            <tbody>
              {priceChanges.map((c) => (
                <tr key={`${c.date}-${c.provider}-${c.id}-${c.type}`}>
                  <td data-label="Date">{formatDate(c.date)}</td>
                  <td data-label="Model">
                    {c.id} <span className="retires">{providerName(c.provider)}</span>
                  </td>
                  <td data-label="Change">
                    {c.type === "new" ? "New" : c.output + c.input > (c.was?.output ?? 0) + (c.was?.input ?? 0) ? "Price up" : "Price down"}
                  </td>
                  <td data-label="Input / 1M">
                    {c.was && c.was.input !== c.input ? `${usd(c.was.input)} → ` : ""}
                    {usd(c.input)}
                  </td>
                  <td data-label="Output / 1M">
                    {c.was && c.was.output !== c.output ? `${usd(c.was.output)} → ` : ""}
                    {usd(c.output)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No changes recorded yet.</p>
      )}
    </main>
  );
}
