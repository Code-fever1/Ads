# SEO & Site Record Ledger

Read this file **before** adding a site folder, a public page, AdSense tags, or a sitemap. Update the matching site section **after** the work ships.

Copy working patterns from `01-ai-tools` (Kiln). Do not invent a second SEO stack.

## Must never do

- Mix niches on one subdomain (no jobs on Kiln, no AI tools on Rolepaper).
- Add `kiln.toolfolio.page` or `rolepaper.toolfolio.page` as extra AdSense **sites**. One property: **toolfolio.page**.
- Put `ads.txt` on a subdomain. Apex only: `https://toolfolio.page/ads.txt`. Subdomain `ads.txt` 404 is expected.
- Set `alternates.canonical: "/"` in `app/layout.tsx`. That canonicalizes every URL to the homepage. Each page sets its own canonical via `pageMeta`.
- Inflate hub metrics. Kiln has **37** tool profiles. Rolepaper caps the live board at **100** software/ML jobs. Electrical is a supporting filter, not a full inventory.
- Turn on Auto ads until AdSense status is **Ready**.
- Put the AdSense snippet on `04-lottery` until a gambling-ads certification exists. An unlicensed lottery or betting subdomain on the same publisher ID can put `toolfolio.page` at risk. No `ads.txt` on that subdomain either.
- Chase head terms: `jobs`, `job search`, `Indeed`, `ChatGPT` login, `electrician near me`.

## New folder / new site blueprint

Folder names stay `NN-niche` (`04-…` next). Each site is its own Vercel project + Name.com CNAME to `cname.vercel-dns.com`.

Duplicate from Kiln, then change names/domains:

1. `lib/site.ts` — `name`, `domain`, `description`.
2. `lib/seo.ts` — `pageMeta()` with per-page `canonical`, Open Graph, Twitter.
3. `app/layout.tsx` — `metadataBase`, title template, **no** layout canonical. Conditional AdSense tag in `<head>` gated on `ADSENSE_CLIENT_ID` (`NEXT_PUBLIC_ADSENSE_CLIENT_ID` from `lib/site.ts`; renders nothing while empty):
   `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`
4. Footer on every page: Privacy `https://toolfolio.page/privacy` and Ads `https://toolfolio.page/disclosure`.
5. `lib/jsonld.ts` + `JsonLd` — `Organization`, `WebSite`, `BreadcrumbList`, `ItemList`, plus niche type (`SoftwareApplication`, `JobPosting`, later `Offer`/`Product`).
6. `app/robots.ts` — copy the `aiCrawlers` allow-list from `01-ai-tools/app/robots.ts`. Disallow `/api/`.
7. `app/sitemap.ts` — absolute `https://{subdomain}.toolfolio.page` URLs for every indexable path.
8. `app/llms.txt/route.ts` — short purpose + “do not use this site for …” boundaries. Google ignores it; other engines may not.
9. `app/opengraph-image.tsx` — site-specific OG image.
10. Semantic HTML: `<time dateTime>`, visible “we are not the vendor/employer”, answer-first H1/H2. Tables on desktop, cards on small screens.
11. After deploy: add a section below, tick what shipped, leave Search Console boxes unchecked until the user submits them.
12. **Search Console Indexing Protocol**: After adding the property and submitting `/sitemap.xml`, wait for status to flip to **Success**. Then manually request indexing for the homepage and 1–2 top pillar URLs via URL Inspection to seed Googlebot crawl pipelines immediately.

## AdSense (network-wide)

> **Status (1 Jan 2027): RESUBMITTED, getting ready.** Declined on 1 Jan 2027 with no reason given. Fixed the same day (Rolepaper's copied job pages and broken links, Kiln's privacy page, salary pages cut from 144 to 30) and sent again. `toolfolio.page` is added in AdSense with publisher `ca-pub-5974580626732926`, the same ID that was removed on 10 Dec 2026 as terminated. The hub serves the `google-adsense-account` meta tag and `ads.txt`. No ad script is loaded: `ADSENSE_CLIENT_ID` stays empty until the site is **Ready**.

| Item | Value |
| --- | --- |
| Status | **Getting ready** (resubmitted 1 Jan 2027) |
| Publisher | `ca-pub-5974580626732926` (meta tag in `00-hub/app/layout.tsx`) |
| ads.txt | `00-hub/public/ads.txt`, apex only |
| Privacy | `https://toolfolio.page/privacy` |
| Disclosure | `https://toolfolio.page/disclosure` |
| CMP site name | **Toolfolio** (not Kiln) |
| Eligible sites (hooked & ready) | `00-hub`, `01-ai-tools`, `02-jobs` (`lib/site.ts` → `ADSENSE_CLIENT_ID`, currently `""` so no tag renders) |
| Excluded sites | `04-lottery` (never add AdSense without gambling certification) |

### Turning ads on (when the site is Ready)
1. Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-5974580626732926` in Vercel (or update `ADSENSE_CLIENT_ID` fallback in `00-hub/lib/site.ts`, `01-ai-tools/lib/site.ts`, `02-jobs/lib/site.ts`, and any new eligible sites).
2. Keep `00-hub/public/ads.txt` matching the publisher ID.
3. Verify `04-lottery` still renders zero AdSense tags, update this table, and redeploy.

## One domain (from December 2026)

Kiln is `toolfolio.page/ai` and Rolepaper is `toolfolio.page/jobs`. Lotbook is retired (410). New pages go
under `toolfolio.page`, never a new subdomain. Root `robots.txt` lists all three sitemaps. Rolepaper has no page per job
(removed January 2027; `/jobs/job/*` redirects to `/jobs/latest`) and never copies ad text. Grow page families (salary amounts, occupations) only after most of
the existing ones are indexed. Sections below that mention subdomains describe the old layout.

## Query targeting (honest)

**Kiln** — mid-tail tool queries: `best AI coding tools`, `ChatGPT vs Claude`, `ChatGPT alternatives`, named tool reviews. Not navigational `ChatGPT`.

**Rolepaper** — mid-tail role queries: `remote software jobs`, `frontend developer jobs`, `machine learning jobs`. Electrical hub exists but public feeds are thin. Not `jobs`, Indeed, or electrician-near-me. Listings link straight to the original posting.

**Hub (toolfolio.page)** — free calculators and browser tools for the US, UK, Canada, Australia, Singapore and UAE. Mid-tail tool queries: `uk take home pay calculator`, `paycheck calculator 2027`, `uae gratuity calculator`, `vat calculator uk`, `mortgage calculator with pmi`, `json formatter`, `compress image`. Not head terms like `calculator` or `currency`. Each tool is one indexable page with its own guide, FAQ, sources and checked dates. See `00-hub/TOOLS.md`.

**Lotbook** — mid-tail definitions: what a parlay is, how lottery licensing works, decimal versus American odds. The site is a reference and is **not live**. Not “buy lottery tickets,” “best betting site,” or live odds.

---

## 1. Apex — toolfolio.page (`00-hub`)

- **Niche**: Publisher hub + free tools library (`/tools/*`)
- **Live**: yes (tools section merged into `main` from `tools-hub`)
- **Tools (branch `tools-hub`)**: 11 tools under `/tools/<slug>` from the registry in `00-hub/lib/tools.ts`; `WebApplication` + `FAQPage` + `BreadcrumbList` JSON-LD per tool, `ItemList` on `/` and `/tools`; sitemap with per-tool `lastmod` (daily revalidate); home page re-renders daily (seasonal picks, GA4 "most used"); currency page revalidates every 6 h; Consent Mode v2 defaults (denied in EEA/UK/CH) before GTM; `AdSlot` component off until `NEXT_PUBLIC_ADS_ENABLED=true`; privacy page with contact and opt-out links
- **Shipped**: metadata/`pageMeta`, Organization + WebSite JSON-LD, robots + AI crawlers, sitemap, `/llms.txt`, `lib/site.ts` `ADSENSE_CLIENT_ID` conditional hook (inactive; old AdSense tag & `public/ads.txt` removed 10 Dec 2026, `/ads.txt` header kept in `next.config.ts`), `/privacy`, `/disclosure`, hub metrics match live inventory (37 tools, up to 100 jobs), intent pills hit real slugs (`/categories/coding`, `/frontend-developer-jobs`), Google Tag Manager `GTM-MHVKR5DM` with cookie domain `toolfolio.page` (same container on Kiln, Rolepaper, and Lotbook)
- **Search Console**:
  - [x] URL-prefix property: `https://toolfolio.page`
  - [x] Sitemap submitted: `https://toolfolio.page/sitemap.xml` — **Status: SUCCESS** (20 Sep 2026)
  - [ ] Domain property `toolfolio.page` (covers all subdomains) — still a Search Console UI action
  - [x] Seed page indexing requested:
    - `https://toolfolio.page/` (Homepage)

## 2. Kiln — kiln.toolfolio.page (`01-ai-tools`)

- **Niche**: AI tools directory
- **Live**: yes
- **Shipped**: `pageMeta` + canonicals, SoftwareApplication / ItemList / FAQPage / Article / Breadcrumb, per-tool `opengraph-image`, robots, sitemap, `/feed.xml`, `/llms.txt`, 37 per-tool JSON profiles (`data/tools/*.json`) with structured `pricingTiers` & `>45d` stale amber warnings, 10 categories, 12 comparisons (including 3-way), 9 best-of rankings, 8 guides, static-only build (`force-static`), `ADSENSE_CLIENT_ID` conditional hook in `lib/site.ts` + `app/layout.tsx` (inactive until new AdSense account is issued), GA4/GSC config placeholders in `lib/site.ts`, Google Tag Manager `GTM-MHVKR5DM` (shared with the hub, cookie domain `toolfolio.page`), `/about`, `/contact`, `/privacy`, `/terms`, `/newsletter`, 301s for `/compare/cursor-vs-claude`, `/compare/cursor-vs-windsurf`, `/compare/chatgpt-vs-gemini`, `/compare/lovable-vs-bolt`, `/categories/code`, `/categories/ai-*`, `/best/best-*`, `/guides/*`, `/affiliate-disclosure`, `/submit-tool`
- **Search Console**:
  - [x] URL-prefix property: `https://kiln.toolfolio.page`
  - [x] Sitemap submitted: `https://kiln.toolfolio.page/sitemap.xml` — **Status: SUCCESS** (20 Sep 2026)
  - [x] Seed pages indexing requested:
    - `https://kiln.toolfolio.page/` (Homepage)
    - `https://kiln.toolfolio.page/tools` (Full interactive catalog)
    - `https://kiln.toolfolio.page/best/ai-coding-tools` (Top ranking guide)

## 3. Rolepaper — rolepaper.toolfolio.page (`02-jobs`)

- **Niche**: Software jobs aggregator (electrical/embedded is a supporting filter when feeds match)
- **Live**: yes
- **Shipped**: `pageMeta` + canonicals, Article / Breadcrumb, OG/Twitter + `opengraph-image` (`force-static`), robots (disallow `/api/` and `/*?*`, AI crawlers included), sitemap from the cached job snapshot (`revalidate = 21600`), `/feed.xml`, `/llms.txt`, `lib/site.ts` `ADSENSE_CLIENT_ID` conditional hook (inactive; old AdSense tag removed 10 Dec 2026), Privacy + Ads footer, software-first titles, 301 `/electrical-jobs` → `/electrical-engineer-jobs`, public pages `revalidate = 7200`, one `unstable_cache` snapshot (`revalidate: 14400`, ≤100 normalized jobs; HTML stripped once), `/api/jobs/live` serves that snapshot with `s-maxage=3600`, Google Tag Manager `GTM-MHVKR5DM` (shared with the hub, cookie domain `toolfolio.page`)
- **Search Console**:
  - [x] URL-prefix property: `https://rolepaper.toolfolio.page`
  - [x] Sitemap submitted: `https://rolepaper.toolfolio.page/sitemap.xml` — **Status: SUCCESS** (20 Sep 2026)
  - [x] Seed pages indexing requested:
    - `https://rolepaper.toolfolio.page/` (Homepage)
    - `https://rolepaper.toolfolio.page/jobs` (Live classifieds board)
    - `https://rolepaper.toolfolio.page/remote-jobs` (Top remote role hub)

## 4. Lotbook — lottery.toolfolio.page (`04-lottery`)

- **Niche**: Lottery and betting reference (one wagering niche; not mixed with jobs or AI tools)
- **Live**: Vercel project `04-lottery` is in production on `https://lottery.toolfolio.page` (verified 200, 9 Dec 2026). Hub production links that host. Copy says legal approvals are still open. No tickets, no wagers, no accounts.
- **Shipped**: `pageMeta` + per-page canonicals, Organization / WebSite / Article / FAQPage / ItemList / Breadcrumb, robots + AI crawlers, sitemap, `/llms.txt`, OG image, 19 desk pages plus home, alias redirects (`/sportsbook`, `/lotto`, `/slots`, `/glossary`, others), Google Tag Manager `GTM-MHVKR5DM` (same container as the hub). **No AdSense tag. No ads.txt.** Footer Privacy + Ads point at the hub. Hub homepage links the subdomain so Google can discover it. `robots.txt` already points at `https://lottery.toolfolio.page/sitemap.xml`, so a separate Search Console sitemap paste is optional.
- **Search Console**:
  - [ ] Optional. Domain property `toolfolio.page` would already cover this host. No separate sitemap submit is required for discovery once the hub link and `robots.txt` are crawled.

## 5. Floor Price — TBD (`03-gaming-deals`)

- **Niche**: Gaming / gadget deals
- **Status**: Research only — do not deploy until unique pages exist
- **Shipped**: none (follow blueprint; schema `Offer`/`Product`; still no extra AdSense site; still no ads.txt on the subdomain)
- **Search Console**: pending live URL
