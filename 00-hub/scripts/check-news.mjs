#!/usr/bin/env node
/**
 * Checks every story in data/news and writes data/news-index.json.
 * Runs before every build (package.json "prebuild"), so a story that breaks a
 * rule stops the deploy and the live site keeps the previous version.
 *
 * One file per story: data/news/YYYY-MM-DD-short-slug.json
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

export const CATEGORIES = ["money", "jobs", "tech", "ai", "holidays", "world"];
const REGIONS = ["us", "uk", "both"];
const MAX_A_DAY = 6;
const MIN_WORDS = 250;
const MAX_WORDS = 1200;
// One source is enough only when it is the body that made the announcement.
const OFFICIAL = /(^|\.)(gov|gov\.uk|gov\.au|gc\.ca|canada\.ca|europa\.eu|bankofengland\.co\.uk|who\.int|un\.org)$/;

const folder = new URL("../data/news/", import.meta.url);
const errors = [];
const stories = [];
const slugs = new Set();
const titles = new Set();
const perDay = {};

const isText = (v) => typeof v === "string" && v.trim().length > 0 && !/<[a-z!/]/i.test(v);
const words = (v) => v.split(/\s+/).filter(Boolean).length;

for (const file of readdirSync(folder).sort()) {
  const fail = (message) => errors.push(`${file}: ${message}`);
  const name = file.match(/^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.json$/);
  if (!name) {
    fail("file name must be YYYY-MM-DD-short-slug.json in lowercase");
    continue;
  }
  const [, day, slug] = name;
  let story;
  try {
    story = JSON.parse(readFileSync(new URL(file, folder), "utf8"));
  } catch (error) {
    fail(`not valid JSON (${error.message})`);
    continue;
  }

  if (slugs.has(slug)) fail(`the address "${slug}" is already used`);
  slugs.add(slug);
  if (!isText(story.title) || story.title.length < 20 || story.title.length > 110) fail("title must be 20 to 110 characters");
  else if (titles.has(story.title.toLowerCase())) fail("another story has the same title");
  else titles.add(story.title.toLowerCase());
  if (!isText(story.description) || story.description.length < 50 || story.description.length > 170) {
    fail("description must be 50 to 170 characters");
  }
  const published = Date.parse(story.published ?? "");
  if (!/T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(story.published ?? "") || Number.isNaN(published)) {
    fail('published must be a date and time with a zone, like "2027-01-05T08:00:00Z"');
  } else {
    if (new Date(published).toISOString().slice(0, 10) !== day) fail("the date in the file name must be the UTC date of published");
    if (published > Date.now() + 60 * 60 * 1000) fail("published is in the future");
    if (story.updated && !(Date.parse(story.updated) >= published)) fail("updated must be after published");
  }
  if (!CATEGORIES.includes(story.category)) fail(`category must be one of ${CATEGORIES.join(", ")}`);
  if (!REGIONS.includes(story.region)) fail(`region must be one of ${REGIONS.join(", ")}`);
  if (!Array.isArray(story.keyPoints) || story.keyPoints.length < 2 || story.keyPoints.length > 4 || !story.keyPoints.every(isText)) {
    fail("keyPoints must be 2 to 4 sentences");
  }

  let total = 0;
  if (!Array.isArray(story.body) || !story.body.length) fail("body is empty");
  else {
    for (const block of story.body) {
      const text = block.p ?? block.h2 ?? block.list;
      const parts = Array.isArray(text) ? text : [text];
      if (Object.keys(block).length !== 1 || !parts.every(isText)) {
        fail('each body block is {"p": "…"}, {"h2": "…"} or {"list": ["…"]} in plain text');
        break;
      }
      total += parts.reduce((sum, part) => sum + words(part), 0);
    }
    if (total < MIN_WORDS || total > MAX_WORDS) fail(`body has ${total} words; keep it between ${MIN_WORDS} and ${MAX_WORDS}`);
  }

  const hosts = [];
  for (const source of story.sources ?? []) {
    if (!isText(source.name) || !/^https:\/\//.test(source.url ?? "")) fail("each source needs a name and an https address");
    else hosts.push(new URL(source.url).hostname.replace(/^www\./, ""));
  }
  if (new Set(hosts).size < 2 && !(hosts.length && hosts.every((h) => OFFICIAL.test(h)))) {
    fail("needs two sources from different sites, or an official government source");
  }
  if ((story.related ?? []).some((path) => !path.startsWith("/") || path.startsWith("/news"))) {
    fail("related must be site paths such as /tools/us-paycheck-calculator");
  }

  perDay[day] = (perDay[day] ?? 0) + 1;
  if (perDay[day] > MAX_A_DAY) fail(`more than ${MAX_A_DAY} stories on ${day}`);
  stories.push({ slug, ...story, related: story.related ?? [] });
}

if (errors.length) {
  console.error(`News check failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

stories.sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
writeFileSync(new URL("../data/news-index.json", import.meta.url), `${JSON.stringify(stories, null, 1)}\n`);
console.log(`News check passed: ${stories.length} stories`);
