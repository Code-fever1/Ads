import "server-only";
import { getGoogleAccessToken, serviceAccountConfigured } from "@/lib/google-auth";
import { tools } from "@/lib/tools";

/**
 * "Most used" ordering for the home page.
 *
 * Every tool sends a `tool_use` event to the dataLayer the first time someone
 * gets a result (components/track.ts). Forward it to GA4 in Tag Manager with
 * an event parameter `tool_slug`, and register `tool_slug` as an event-scoped
 * custom dimension in GA4. Then set:
 *
 *   GA4_PROPERTY_ID               numeric GA4 property id
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL  (see lib/google-auth.ts), added as a Viewer on the property
 *   GOOGLE_SERVICE_ACCOUNT_KEY
 *
 * The home page re-renders once a day and reads the last 28 days of uses.
 * Without those variables it falls back to the editorial order below, so
 * nothing breaks before Analytics is wired up.
 */

const editorialOrder = [
  "mortgage-calculator",
  "uk-take-home-pay-calculator",
  "us-paycheck-calculator",
  "compound-interest-calculator",
  "currency-converter",
  "json-formatter",
  "image-compressor",
  "vat-gst-calculator",
  "loan-calculator",
  "australia-pay-calculator",
  "uae-gratuity-calculator",
];

/** Editorial order, with any tool added to the registry later appended. */
function fallbackOrder(): string[] {
  return [...editorialOrder, ...tools.map((t) => t.slug).filter((s) => !editorialOrder.includes(s))];
}

export type Popularity = { slugs: string[]; source: "analytics" | "editorial" };

export async function getPopularTools(): Promise<Popularity> {
  const property = process.env.GA4_PROPERTY_ID;
  if (!property || !serviceAccountConfigured()) {
    return { slugs: fallbackOrder(), source: "editorial" };
  }
  const token = await getGoogleAccessToken("https://www.googleapis.com/auth/analytics.readonly");
  if (!token) return { slugs: fallbackOrder(), source: "editorial" };

  try {
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        dateRanges: [{ startDate: "28daysAgo", endDate: "yesterday" }],
        dimensions: [{ name: "customEvent:tool_slug" }],
        metrics: [{ name: "eventCount" }],
        dimensionFilter: { filter: { fieldName: "eventName", stringFilter: { value: "tool_use" } } },
        orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
        limit: 50,
      }),
      next: { revalidate: 86400 },
    });
    if (!res.ok) return { slugs: fallbackOrder(), source: "editorial" };
    const json = (await res.json()) as { rows?: { dimensionValues: { value: string }[] }[] };
    const known = new Set(tools.map((t) => t.slug));
    const ranked = (json.rows ?? []).map((r) => r.dimensionValues[0]?.value).filter((s): s is string => known.has(s));
    if (ranked.length < 3) return { slugs: fallbackOrder(), source: "editorial" };
    // New tools without data yet keep their editorial place after the ranked ones.
    const rest = fallbackOrder().filter((s) => !ranked.includes(s));
    return { slugs: [...ranked, ...rest], source: "analytics" };
  } catch {
    return { slugs: fallbackOrder(), source: "editorial" };
  }
}
