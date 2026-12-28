#!/usr/bin/env node
/**
 * Refreshes data/us-occupations.json from the US Bureau of Labor Statistics
 * (Occupational Employment and Wage Statistics, public domain).
 * Run from 00-hub: node scripts/update-salaries.mjs
 *
 * The public API allows 25 series a request and 25 requests a day without a key.
 * New estimates are published once a year, around spring.
 */
import { writeFileSync } from "node:fs";

const OCCUPATIONS = [
  ["software-developer", "151252", "Software developer"],
  ["web-developer", "151254", "Web developer"],
  ["data-scientist", "152051", "Data scientist"],
  ["information-security-analyst", "151212", "Information security analyst"],
  ["qa-tester", "151253", "QA analyst and tester"],
  ["computer-systems-analyst", "151211", "Computer systems analyst"],
  ["database-administrator", "151242", "Database administrator"],
  ["network-administrator", "151244", "Network and systems administrator"],
  ["network-architect", "151241", "Computer network architect"],
  ["it-support-specialist", "151232", "IT support specialist"],
  ["it-manager", "113021", "IT manager"],
  ["electrical-engineer", "172071", "Electrical engineer"],
  ["electronics-engineer", "172072", "Electronics engineer"],
  ["computer-hardware-engineer", "172061", "Computer hardware engineer"],
  ["registered-nurse", "291141", "Registered nurse"],
  ["elementary-school-teacher", "252021", "Elementary school teacher"],
  ["accountant", "132011", "Accountant and auditor"],
  ["lawyer", "231011", "Lawyer"],
  ["physical-therapist", "291123", "Physical therapist"],
  ["project-manager", "131082", "Project management specialist"],
];
// Annual wage at the 10th, 25th, 50th, 75th and 90th percentiles.
const TYPES = { p10: "11", p25: "12", median: "13", p75: "14", p90: "15" };
const seriesId = (soc, type) => `OEUN0000000000000${soc}${type}`;

const year = new Date().getUTCFullYear();
const ids = OCCUPATIONS.flatMap(([, soc]) => Object.values(TYPES).map((type) => seriesId(soc, type)));
const values = new Map();

for (let i = 0; i < ids.length; i += 25) {
  const response = await fetch("https://api.bls.gov/publicAPI/v2/timeseries/data/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ seriesid: ids.slice(i, i + 25), startyear: String(year - 3), endyear: String(year) }),
    signal: AbortSignal.timeout(60_000),
  });
  const body = await response.json();
  if (body.status !== "REQUEST_SUCCEEDED") throw new Error(`BLS: ${body.status} ${body.message?.join("; ")}`);
  for (const series of body.Results.series) {
    const latest = series.data[0];
    if (latest) values.set(series.seriesID, { year: Number(latest.year), value: Number(latest.value) || null });
  }
}

const occupations = OCCUPATIONS.map(([slug, soc, name]) => {
  const pay = {};
  for (const [key, type] of Object.entries(TYPES)) pay[key] = values.get(seriesId(soc, type))?.value ?? null;
  const dataYear = values.get(seriesId(soc, TYPES.median))?.year ?? null;
  return { slug, soc: `${soc.slice(0, 2)}-${soc.slice(2)}`, name, year: dataYear, ...pay };
}).filter((o) => o.median);

if (occupations.length < OCCUPATIONS.length * 0.8) throw new Error(`only ${occupations.length} occupations returned; not saving`);

writeFileSync(
  new URL("../data/us-occupations.json", import.meta.url),
  `${JSON.stringify({ checkedOn: new Date().toISOString().slice(0, 10), occupations }, null, 1)}\n`,
);
console.log(`saved ${occupations.length} occupations`);
