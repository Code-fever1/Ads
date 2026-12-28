#!/usr/bin/env node
/**
 * Refreshes data/holidays.json. Run from 00-hub: node scripts/update-holidays.mjs
 *
 * UK: GOV.UK's official bank holiday feed (includes substitute days).
 * US, Canada, Australia: Nager.Date (MIT licensed public holiday API).
 * The file is committed, so a source being down never breaks a build.
 */
import { writeFileSync } from "node:fs";

const firstYear = new Date().getUTCFullYear();
const years = [firstYear, firstYear + 1, firstYear + 2];

async function json(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url} failed ${response.status}`);
  return response.json();
}

/** An entry: date, name, and the regions it applies to (null = nationwide). */
async function uk() {
  const feed = await json("https://www.gov.uk/bank-holidays.json");
  const out = {};
  for (const [key, region] of [
    ["england-and-wales", "England and Wales"],
    ["scotland", "Scotland"],
    ["northern-ireland", "Northern Ireland"],
  ]) {
    for (const event of feed[key].events) {
      const year = event.date.slice(0, 4);
      if (!years.includes(Number(year))) continue;
      const list = (out[year] ??= []);
      const name = event.notes ? `${event.title} (${event.notes.toLowerCase()})` : event.title;
      const found = list.find((h) => h.date === event.date && h.name === name);
      if (found) found.regions.push(region);
      else list.push({ date: event.date, name, regions: [region] });
    }
  }
  for (const list of Object.values(out)) list.sort((a, b) => a.date.localeCompare(b.date));
  return out;
}

async function nager(code) {
  const out = {};
  for (const year of years) {
    const rows = await json(`https://date.nager.at/api/v3/PublicHolidays/${year}/${code}`);
    out[year] = rows
      // For the US, keep federal holidays; state-only and observance rows differ widely.
      .filter((h) => code !== "US" || h.global)
      .map((h) => ({
        date: h.date,
        name: code !== "US" && h.name === "St. Stephen's Day" ? "Boxing Day" : h.name,
        regions: h.global ? null : h.counties.map((c) => c.slice(code.length + 1)),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }
  return out;
}

const data = {
  checkedOn: new Date().toISOString().slice(0, 10),
  countries: { uk: await uk(), us: await nager("US"), canada: await nager("CA"), australia: await nager("AU") },
};

// Refuse to overwrite good data with an empty answer.
for (const [country, byYear] of Object.entries(data.countries)) {
  for (const [year, list] of Object.entries(byYear)) {
    if (Number(year) <= firstYear + 1 && list.length < 7) throw new Error(`${country} ${year}: only ${list.length} days`);
  }
}

writeFileSync(new URL("../data/holidays.json", import.meta.url), `${JSON.stringify(data, null, 1)}\n`);
console.log("data/holidays.json updated", Object.fromEntries(
  Object.entries(data.countries).map(([c, y]) => [c, Object.fromEntries(Object.entries(y).map(([k, v]) => [k, v.length]))]),
));
