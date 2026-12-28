#!/usr/bin/env node
/**
 * Daily health check for toolfolio.page. Run from the repository root:
 *   node scripts/daily-check.mjs
 * Prints a markdown report and exits 1 if anything failed. Node 20+, no packages.
 */
import { readdirSync, readFileSync } from "node:fs";
import { Resolver } from "node:dns/promises";

const SITE = "https://toolfolio.page";
const SITEMAPS = [`${SITE}/sitemap.xml`, `${SITE}/ai/sitemap.xml`, `${SITE}/jobs/sitemap.xml`];
const JOBS_FEED = `${SITE}/jobs/api/jobs/live`;
const HOSTS = ["toolfolio.page", "kiln.toolfolio.page", "rolepaper.toolfolio.page", "lottery.toolfolio.page"];
const MIN_JOBS = 50;

const fails = [];
const warns = [];
const passes = [];
const root = new URL("..", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const ageInDays = (iso) => Math.floor((Date.now() - Date.parse(`${iso}T00:00:00Z`)) / 86_400_000);

const get = (url) => fetch(url, { signal: AbortSignal.timeout(60_000), headers: { "User-Agent": "toolfolio-daily-check" } });

async function checkPages() {
  for (const sitemap of SITEMAPS) {
    let urls = [];
    try {
      const response = await get(sitemap);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      urls = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replaceAll("&amp;", "&"));
      if (!urls.length) throw new Error("no addresses in it");
    } catch (error) {
      fails.push(`Sitemap ${sitemap}: ${error.message}`);
      continue;
    }
    const broken = [];
    const queue = [...urls];
    await Promise.all(
      Array.from({ length: 8 }, async () => {
        for (let url = queue.pop(); url; url = queue.pop()) {
          try {
            const response = await get(url);
            if (response.status !== 200) broken.push(`${url} (HTTP ${response.status})`);
            await response.arrayBuffer();
          } catch (error) {
            broken.push(`${url} (${error.message})`);
          }
        }
      }),
    );
    if (broken.length) fails.push(`${broken.length} of ${urls.length} pages in ${sitemap} do not load: ${broken.slice(0, 5).join(", ")}`);
    else passes.push(`${urls.length} pages in ${sitemap} load`);
  }
}

async function checkJobs() {
  try {
    const feed = await (await get(JOBS_FEED)).json();
    const sources = ["Remote OK", "Himalayas", "Arbeitnow"].filter((s) => !feed.jobs.some((j) => j.sourceLabel === s));
    if (feed.count < MIN_JOBS) fails.push(`Job feed has only ${feed.count} jobs (expected at least ${MIN_JOBS})`);
    else passes.push(`Job feed has ${feed.count} jobs`);
    if (sources.length) warns.push(`Job feed has nothing from: ${sources.join(", ")}`);
  } catch (error) {
    fails.push(`Job feed ${JOBS_FEED}: ${error.message}`);
  }
}

function checkToolPrices() {
  const old = [];
  const veryOld = [];
  for (const file of readdirSync(new URL("01-ai-tools/data/tools/", root))) {
    if (!file.endsWith(".json")) continue;
    const tool = JSON.parse(read(`01-ai-tools/data/tools/${file}`));
    const age = ageInDays(tool.lastVerified);
    if (age > 60) veryOld.push(tool.slug);
    else if (age > 30) old.push(tool.slug);
  }
  if (veryOld.length) fails.push(`${veryOld.length} Kiln tool prices not checked for over 60 days: ${veryOld.join(", ")}`);
  if (old.length) warns.push(`${old.length} Kiln tool prices not checked for over 30 days: ${old.join(", ")}`);
  if (!veryOld.length && !old.length) passes.push("Kiln tool prices checked within 30 days");
}

function checkFigures() {
  const source = read("00-hub/lib/figures.ts");
  let due = 0;
  for (const match of source.matchAll(/label: "([^"]+)",\s+checkedOn: "[\d-]+",\s+reviewBy: "([\d-]+)"/g)) {
    const [, label, reviewBy] = match;
    const left = -ageInDays(reviewBy);
    if (left < 0) fails.push(`Figures overdue for review since ${reviewBy}: ${label}`);
    else if (left <= 30) warns.push(`Figures due for review on ${reviewBy}: ${label}`);
    else continue;
    due += 1;
  }
  if (!due) passes.push("No tax figures are due for review within 30 days");

  const holidays = JSON.parse(read("00-hub/data/holidays.json")).checkedOn;
  if (ageInDays(holidays) > 100) warns.push(`Holiday data last refreshed ${holidays}: run 00-hub/scripts/update-holidays.mjs`);
  const salaries = JSON.parse(read("00-hub/data/us-occupations.json")).checkedOn;
  if (ageInDays(salaries) > 400) warns.push(`US salary data last refreshed ${salaries}: run 00-hub/scripts/update-salaries.mjs`);
  const ukSalaries = JSON.parse(read("00-hub/data/uk-occupations.json")).checkedOn;
  if (ageInDays(ukSalaries) > 400) warns.push(`UK salary data last refreshed ${ukSalaries}: run 00-hub/scripts/update-uk-salaries.py`);
}

// Ordinary lookups answer from whichever server replies, so a half-broken setup
// passes at random. This asks the registry for the nameservers and then each one.
async function checkDns() {
  let nameservers;
  try {
    const record = await (await get("https://rdap.org/domain/toolfolio.page")).json();
    nameservers = record.nameservers.map((n) => n.ldhName.toLowerCase());
    if (!nameservers.length) throw new Error("none listed");
  } catch (error) {
    warns.push(`Could not read the domain's nameservers from the registry (${error.message})`);
    return;
  }

  const providers = new Set(nameservers.map((n) => n.split(".").slice(-2).join(".")));
  if (providers.size > 1) fails.push(`DNS is split between providers: ${[...providers].sort().join(" and ")}`);
  else passes.push(`DNS is run by one provider (${[...providers][0]})`);

  const options = { timeout: 10_000, tries: 2 };
  const publicDns = new Resolver(options);
  publicDns.setServers(["8.8.8.8"]);
  const missing = Object.fromEntries(HOSTS.map((host) => [host, []]));
  const noMail = [];
  const noVerification = [];

  for (const nameserver of nameservers) {
    const dns = new Resolver(options);
    try {
      dns.setServers(await publicDns.resolve4(nameserver));
    } catch {
      warns.push(`Could not reach the nameserver ${nameserver}`);
      continue;
    }
    const has = async (method, name) => {
      try {
        return (await dns[method](name)).length > 0;
      } catch {
        return false;
      }
    };
    for (const host of HOSTS) {
      if (!(await has("resolve4", host)) && !(await has("resolveCname", host))) missing[host].push(nameserver);
    }
    if (!(await has("resolveMx", "toolfolio.page"))) noMail.push(nameserver);
    if (!(await has("resolveTxt", "toolfolio.page"))) noVerification.push(nameserver);
  }

  for (const [host, failed] of Object.entries(missing)) {
    if (failed.length) fails.push(`${host} is missing on ${failed.length} of ${nameservers.length} nameservers`);
  }
  if (noMail.length === nameservers.length) fails.push("No mail record: hello@toolfolio.page cannot receive email");
  else if (noMail.length) fails.push(`The mail record is missing on ${noMail.length} of ${nameservers.length} nameservers`);
  if (noVerification.length) {
    warns.push(`The Google verification record is missing on ${noVerification.length} of ${nameservers.length} nameservers`);
  }
}

async function checkNews() {
  const stories = JSON.parse(read("00-hub/data/news-index.json"));
  const newest = stories[0]?.published;
  const hours = newest ? Math.floor((Date.now() - Date.parse(newest)) / 3_600_000) : Infinity;
  if (hours > 48) warns.push(`No news story for ${Number.isFinite(hours) ? `${Math.floor(hours / 24)} days` : "any day yet"}`);
  else passes.push(`Newest news story is ${hours} hours old`);
  try {
    const response = await get(`${SITE}/news-sitemap.xml`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    fails.push(`News sitemap: ${error.message}`);
  }
}

checkToolPrices();
checkFigures();
await Promise.all([checkPages(), checkJobs(), checkNews(), checkDns()]);

const section = (title, list) => (list.length ? `\n## ${title}\n\n${list.map((line) => `- ${line}`).join("\n")}\n` : "");
console.log(
  `# Daily check ${new Date().toISOString().slice(0, 10)}\n\n${fails.length} failed, ${warns.length} warnings, ${passes.length} passed.` +
    section("Failed", fails) +
    section("Warnings", warns) +
    section("Passed", passes),
);
process.exitCode = fails.length ? 1 : 0;
