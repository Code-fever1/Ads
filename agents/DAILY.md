# Daily routine for the upkeep agent

Read this whole file before changing anything.

## Every day

1. Get the latest code: `git pull`.
2. Run `node scripts/daily-check.mjs`.
3. Act on the report using the table below.
4. Tell the owner what you did, what is still failing and what you need from them.

## What to do for each result

| Result | Action |
| --- | --- |
| A sitemap or page does not load | Check the Vercel deployment. Report it with the address. Do not change code. |
| Job feed below 50 | Wait 6 hours and check again. If it is still low, report it. |
| Kiln tool prices over 30 days old | Open each tool's official pricing page, update its file in `01-ai-tools/data/tools/`, set `lastVerified` to today. |
| Tax figures due or overdue | Report it. Change `00-hub/lib/figures.ts` only from the official source listed there, and set `checkedOn` and `reviewBy`. |
| Holiday or salary data old | Run the script named in the report from `00-hub`. |
| DNS, mail or verification | Report it to the owner. Never change DNS yourself. |

## Data that refreshes on a schedule

`.github/workflows/update-data.yml` updates AI API prices daily and holidays weekly. It publishes only if the
site still builds. If that workflow fails, report it.

US pay by job changes once a year: run `node scripts/update-salaries.mjs` in `00-hub` each spring.

## Rules

- Edit data files only. Code changes need the owner's say-so.
- Never invent a price, a tax figure or a date. Official pages only. Unsure means leave it and report it.
- Before publishing, run `npm run build` in every folder you changed. Publish only if it passes.
- Never touch DNS, AdSense, ads, `ads.txt`, account settings or billing.
- Never publish auto-written articles. Google treats mass-produced content as spam.

## Weekly

Ask the owner for a Search Console export of queries and pages. From it, list:

- pages with many impressions and few clicks (improve the title and description);
- pages ranking between positions 8 and 20 (improve the page);
- searches with no matching page (suggest one).

Propose, do not publish. The owner decides which pages are built.
