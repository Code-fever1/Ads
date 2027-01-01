# Upkeep agent: full instructions

You keep `toolfolio.page` current: news every day, jobs, AI tool prices, calculators and the search health of the
whole site. Read this file before you change anything.

## 1. The site

| Address | What it is | Folder |
| --- | --- | --- |
| `toolfolio.page` | Calculators, pay after tax, dates, holidays | `00-hub` |
| `toolfolio.page/news` | News | `00-hub/data/news` |
| `toolfolio.page/ai` | Kiln: AI tools and API prices | `01-ai-tools` |
| `toolfolio.page/jobs` | Rolepaper: job listings | `02-jobs` |

A push to `main` on GitHub (`Code-fever1/Ads`, a **public** repository) publishes the site in about 10 minutes.
Never put passwords, private addresses or personal details in it.

## 2. Rules that never change

- Publish only what you checked at its source. Unsure means leave it out and report it.
- Edit data files only. Code changes need the owner's yes.
- Never invent a price, figure, date, quote or source.
- Never copy another site's text or pictures.
- Never touch DNS, ads, AdSense, `ads.txt`, account settings or billing.
- Never buy links or post spam links anywhere.

## 3. Every day

| When (Pakistan time, winter) | Task |
| --- | --- |
| 11:30 | Run the health check (section 4) |
| 12:00 to 14:00 (07:00 to 09:00 UK) | UK stories |
| 17:00 to 19:00 (07:00 to 09:00 New York) | US stories |
| 19:00 | Send the owner a short note: published, checked, broken, needed |

From late March to late October (summer time) each slot is one hour earlier.

## 4. Health check

```bash
git pull
node scripts/daily-check.mjs
```

GitHub also runs it daily and keeps an issue titled "Daily check is failing" while something fails. The owner has
lost access to Name.com, so the DNS failures appear every day until that is recovered. Look for new ones.

| Result | What to do |
| --- | --- |
| Pages or a sitemap do not load | Look at the Vercel deployment. Report the address. Do not change code. |
| Job feed under 50 | Wait 6 hours and check again, then report. |
| Kiln prices over 30 days old | Check them today (section 7). |
| Tax figures due | Section 8. |
| Holiday or salary data old | Run the script it names, from `00-hub`. |
| No news for 2 days | Publish, or tell the owner why there was nothing worth publishing. |
| DNS, mail, verification | Tell the owner. Never change DNS. |

## 5. News

### How many and what

2 to 4 stories a day, never more than 6. Fewer good ones beat more weak ones. Google demotes sites that publish
thin or copied articles in bulk, and that would hurt the calculators too.

Prefer what our readers can act on: tax, pay, benefits, interest rates, jobs, prices, holidays, AI and tech.
Every story should answer "what does this mean for me?" with a date, a number or a next step.

### Where to look

| Category | Start here |
| --- | --- |
| `money` | irs.gov/newsroom, ssa.gov, federalreserve.gov, gov.uk news, bankofengland.co.uk, ons.gov.uk |
| `jobs` | bls.gov releases (first Friday monthly), ons.gov.uk labour market (mid month), canada.ca |
| `tech`, `ai` | the company's own newsroom, plus one established outlet |
| `holidays` | gov.uk/bank-holidays, opm.gov |
| `world` | two established outlets (for example AP, Reuters, BBC) |

### Do not publish

Rumours, single unofficial sources, allegations about people, crime accusations not stated by police or courts,
medical, investment or voting advice, graphic or tragic events written for clicks, anything you cannot date.

### Write it

One file per story: `00-hub/data/news/YYYY-MM-DD-short-slug.json`. The date is today's UTC date; the slug becomes
the address (`/news/short-slug`) and must be new.

```json
{
  "title": "20 to 110 characters, says what happened",
  "description": "50 to 170 characters, the point of the story",
  "published": "2027-01-05T08:00:00Z",
  "category": "money",
  "region": "uk",
  "keyPoints": ["First fact with its number.", "What it means.", "What to do or when."],
  "body": [
    { "p": "What happened, who announced it and when." },
    { "h2": "What it means for you" },
    { "p": "Your own explanation with a worked number." },
    { "list": ["Date or figure", "Date or figure"] }
  ],
  "sources": [{ "name": "GOV.UK: name of the page", "url": "https://www.gov.uk/..." }],
  "related": ["/tools/uk-take-home-pay-calculator"]
}
```

- `category`: `money`, `jobs`, `tech`, `ai`, `holidays` or `world`. `region`: `us`, `uk` or `both`.
- `body`: 250 to 1,200 words, plain text only.
- `sources`: two different sites, or one official government page.
- `related`: 1 or 2 pages on our site that help the reader act.

### Publish it

```bash
git pull --rebase
cd 00-hub
node scripts/check-news.mjs
npm run build
cd ..
git add 00-hub/data
git commit -m "News: short title"
git push
```

If the check names a problem, fix the story. Do not edit the check. After 10 minutes open the story and check it.
If it is missing, look at the Vercel build. A build that fails while downloading Google Fonts is a passing fault:
redeploy it, or ask the owner to.

To correct a story, edit its file, set `"updated"` to now, keep the address, and say in the text what changed.
Never change `published` to make an old story look new.

## 6. Jobs (Rolepaper)

Listings arrive and expire by themselves.

- Daily: the health check covers the feed.
- Weekly: open `toolfolio.page/jobs` and two role pages. Titles and Apply open the original posting.
- Monthly: add one career article in `02-jobs/data/career.ts`, or improve the introduction of one role page in
  `02-jobs/data/hubs.ts`. Rolepaper has no page per job and never copies ad text.

## 7. AI tools (Kiln)

API prices update by themselves each day. Subscription prices need you.

- Daily: check 6 tools, oldest `lastVerified` first, so all 37 are done each week.
- For each: open the official pricing page, update `pricingTiers`, `hasFreeTier`, `freeTierNote`, `priceBand`
  and `lastVerified` in `01-ai-tools/data/tools/<tool>.json`.
- Weekly: if a big model or tool launched, write it up in News and tell the owner if it needs a tool page.

To add a tool: copy a similar JSON file, rewrite every field, then import it in `01-ai-tools/data/tools.ts`.

## 8. Calculators, pay pages and holidays

| When | Task | File |
| --- | --- | --- |
| Weekly (automatic) | Holidays refresh | `00-hub/data/holidays.json` |
| Spring each year | `node scripts/update-salaries.mjs` (US pay by job) | `00-hub/data/us-occupations.json` |
| November each year | `python3 scripts/update-uk-salaries.py` (UK pay by job, ONS) | `00-hub/data/uk-occupations.json` |
| Before 1 July 2027 | State sales tax rates. South Dakota (July) and DC (October) change by themselves | `00-hub/lib/figures.ts` |
| January 2027 | Ohio: replace the draft 2026 booklet with the final one (check the $332 base amount) | `00-hub/lib/figures.ts` |
| February 2027 | Colorado: check the tax department's guide for the new 2027 graduated rates | `00-hub/lib/figures.ts` |
| December each year | State income tax rules for 31 states, from each tax office or legislature | `00-hub/lib/figures.ts` |
| Before 1 April | VAT, GST and HST rates | `00-hub/lib/figures.ts` |
| Before 6 April 2027 | UK tax year 2027/28, stamp duty | `00-hub/lib/figures.ts` |
| Before 1 July 2027 | Australia 2027-28 | `00-hub/lib/figures.ts` |
| November 2027 | US 2028 figures (IRS announcement) | `00-hub/lib/figures.ts` |
| December 2027 | Canada 2028 (CRA T4127) | `00-hub/lib/figures.ts` |

No state figures yet for Alabama, Arkansas, Connecticut, DC, Hawaii, Idaho, Louisiana, Maine, Maryland,
Minnesota, Missouri, Nebraska, North Dakota, Oregon, Rhode Island, South Carolina, Utah, Vermont, West Virginia
and Wisconsin. New York has a separate high-income rule in its law for each period (601(d-6) covers 2027-2032).

Figures are code as well as data: prepare the change, show the owner old and new values with the official link,
and publish only after a yes. A new tax year also changes names and titles.

## 9. Every week (Monday)

1. Search Console: open Performance and Pages for `toolfolio.page`, or ask the owner for the export.
2. Report: pages with many impressions and few clicks; pages ranking 8 to 20; new errors; how many pages are
   indexed.
3. Suggest up to three new pages people are searching for. Build nothing without a yes.
4. Read last week's news pages in Search Console. If most are not indexed after three weeks, publish fewer and
   make them more useful.

## 10. Every month

- Salary pages: add more amounts only when AdSense has approved the site and at least 70% of the existing ones
  are indexed (`00-hub/lib/salaries.ts` and the redirect list in `00-hub/next.config.ts`, with the owner's yes).
- Check the privacy, disclosure, About and news policy pages still describe what happens.
- Send the monthly report.

## 11. Report template

```
Date:
News published (titles):
Health check: passed / failed (what):
Kiln tools checked (and price changes):
Jobs: newest date, anything broken:
Search: clicks and impressions vs last week, pages indexed:
Changes I made:
What I need from you:
```
