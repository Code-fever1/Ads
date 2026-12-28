# Toolfolio tools: how the site keeps itself current

The apex site (toolfolio.page) is a library of free calculators and browser tools aimed at visitors in the US, UK, Canada, Australia, Singapore and the UAE. It is built to change with search demand rather than sit still, while staying inside Google's rules: every page is a real, working tool with its own original guide, never a batch of auto-generated thin pages.

## What updates by itself

| What | How | Where |
| --- | --- | --- |
| Exchange rates | Fetched from Frankfurter (ECB reference rates), cached and refreshed at most every 6 hours. AED comes from the USD peg. | `lib/rates.ts`, `app/tools/currency-converter` (`revalidate = 21600`) |
| "Popular right now" on the home page | Date windows for tax seasons, Black Friday, travel, house hunting and job moves per country. The home page re-renders daily and shows whatever is in season. | `lib/seasons.ts`, `app/page.tsx` (`revalidate = 86400`) |
| "Most used this month" | Each tool pushes a `tool_use` event (with `tool_slug`, never the inputs) to the dataLayer. Once GA4 is wired (below), the home page reads the last 28 days daily and ranks tools by use. Until then it uses an editorial order. | `components/tools/shared.tsx`, `lib/popularity.ts` |
| US tax year | The paycheck calculator holds 2026 and 2027 figures and defaults to the current calendar year, switching on 1 January without a deploy. | `lib/figures.ts` (`usYears`) |
| Visitor's country | Calculators pick the visitor's currency and VAT/GST rate from their time zone; the tool list moves their country's tools up. Nothing is sent anywhere. | `guessRegion()` in `components/tools/shared.tsx` |
| Stale figures | Each figure set has `checkedOn` and `reviewBy`. After `reviewBy`, the page shows a notice that new figures may apply, so nothing silently goes out of date. A past tax year has no `reviewBy`: its figures are final. The US paycheck calculator's name and title also follow the calendar. | `lib/figures.ts`, `components/tool-page.tsx` |
| Sitemap | Rebuilt daily. `lastmod` comes from each tool's `updated` date (today for the currency page). | `app/sitemap.ts` |

## Wiring analytics (one-time)

1. In Tag Manager (GTM-MHVKR5DM), add a GA4 Event tag: event name `tool_use`, parameter `tool_slug` = Data Layer Variable `tool_slug`, triggered by Custom Event `tool_use`.
2. In GA4 → Admin → Custom definitions, add an event-scoped custom dimension with parameter `tool_slug`.
3. Create a Google Cloud service account, enable the Google Analytics Data API, and add the service account's email as a Viewer on the GA4 property.
4. In Vercel (00-hub project) set `GA4_PROPERTY_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_SERVICE_ACCOUNT_KEY`.

## Finding the next tool

Run `node scripts/search-console-ideas.mjs` (same service account, added as a user in Search Console). It lists queries that rank just off page one, and tool-type searches that no tool covers yet. Build a new tool when there is steady demand and you can make it genuinely better than a quick answer.

Seasonal and market ideas worth building next: Canada take-home pay (federal + Ontario, BC, Alberta), Singapore take-home pay with CPF, UK stamp duty, US sales tax by state, invoice generator, PDF merge, age and date calculators, percentage calculator.

## Adding a tool (about an hour for a calculator)

1. **Registry**: add an entry to `lib/tools.ts` (slug, name, one-line `short`, category, markets, keywords, `updated`, `appCategory`). The home page, `/tools`, related links, sitemap and `llms.txt` pick it up automatically.
2. **Figures**: if it uses official rates, add a `FigureSet` to `lib/figures.ts` with the source URLs, `checkedOn` and `reviewBy`.
3. **Component**: add a client component in `components/tools/`. Use `Field`, `NumberInput`, `ResultCard`, `useLocalCurrency` and call `useTrackUse(slug, hasResult)`.
4. **Page**: copy any folder under `app/tools/` and change the `pageMeta`, the lede, the guide and the FAQ. Write the guide yourself: how to use it, how the result is worked out, and one or two things people get wrong. Keep `export const revalidate = 86400`.
5. **Season** (optional): add or extend a window in `lib/seasons.ts`.
6. **Popularity**: add the slug to `editorialOrder` in `lib/popularity.ts` if it should appear before analytics data exists.
7. Run `npm run lint` and `npm run build`.

## Keeping figures current

| Figures | Changes | Check |
| --- | --- | --- |
| UK Income Tax, NI, student loans | 6 April each year; Budget in autumn | GOV.UK "Rates and thresholds for employers" |
| US brackets, standard deduction, SS wage base | 1 January; IRS announces in Oct/Nov | IRS newsroom, SSA |
| Australia rates, Medicare levy thresholds | 1 July; thresholds in the May budget | ATO |
| VAT/GST/HST | Rarely; watch budgets | GOV.UK, CRA, IRAS, UAE portal, ATO |
| UAE gratuity | Only if the Labour Law changes | MOHRE, UAE portal |

When you update a set: change the numbers, `checkedOn`, `reviewBy`, and the tool's `updated` date.

## Ads

Ads stay off. `components/ad-slot.tsx` renders nothing until `NEXT_PUBLIC_ADS_ENABLED=true` and `NEXT_PUBLIC_ADSENSE_SLOT` are set. Before turning ads on, publish Google's consent message for EEA/UK/Switzerland in AdSense → Privacy & messaging. Consent Mode v2 defaults are already set in `app/layout.tsx`.

## Page families outside /tools

| Pages | Built from | Update |
| --- | --- | --- |
| `/salary/uk|us|au/...` | `lib/salaries.ts` (which amounts) and `lib/pay.ts` (the maths) | Follow the tax figures |
| `/salary/us/jobs/...` | `data/us-occupations.json` | `node scripts/update-salaries.mjs`, yearly |
| `/holidays/...` | `data/holidays.json` | `node scripts/update-holidays.mjs` (also run weekly by GitHub Actions) |
| `/days-until/...`, `/week-number` | Date rules in `lib/events.ts` and `lib/dates.ts` | Nothing to update |

