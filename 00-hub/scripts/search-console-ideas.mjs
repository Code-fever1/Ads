#!/usr/bin/env node
/**
 * Finds the next tools to build from real search demand.
 *
 * Reads the last 28 days of Google Search Console queries for toolfolio.page
 * and prints two lists:
 *   1. Queries that already bring impressions but rank below the first page
 *      (position > 10): improve the matching tool's page or guide.
 *   2. Queries that contain a tool word ("calculator", "converter", …) but
 *      match no existing tool: candidates for a new tool.
 *
 * Run locally:
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL=... GOOGLE_SERVICE_ACCOUNT_KEY="$(cat key.pem)" \
 *   node scripts/search-console-ideas.mjs
 *
 * The service account must be added as a user on the Search Console property
 * (Settings → Users and permissions → Restricted is enough).
 */
import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";

const SITE = process.env.GSC_SITE ?? "sc-domain:toolfolio.page";
const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.replace(/\\n/g, "\n");
if (!email || !key) {
  console.error("Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_SERVICE_ACCOUNT_KEY first.");
  process.exit(1);
}

const b64 = (s) => Buffer.from(s).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

async function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64(
    JSON.stringify({
      iss: email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const sig = createSign("RSA-SHA256").update(`${head}.${body}`).sign(key);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${head}.${body}.${b64(sig)}`,
    }),
  });
  if (!res.ok) throw new Error(`Token request failed: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

// Keywords of existing tools, read from the registry source so this script needs no build step.
const registry = readFileSync(new URL("../lib/tools.ts", import.meta.url), "utf8");
const known = [...registry.matchAll(/keywords: \[([^\]]+)\]/g)]
  .flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((k) => k[1].toLowerCase()));

const toolWords = /(calculator|calc|converter|convert|generator|formatter|compressor|checker|estimator|counter|planner)/i;

const end = new Date();
const start = new Date(end.getTime() - 28 * 86400000);
const day = (d) => d.toISOString().slice(0, 10);

const access = await token();
const res = await fetch(
  `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
  {
    method: "POST",
    headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json" },
    body: JSON.stringify({ startDate: day(start), endDate: day(end), dimensions: ["query", "country"], rowLimit: 5000 }),
  },
);
if (!res.ok) throw new Error(`Search Console query failed: ${res.status} ${await res.text()}`);
const rows = (await res.json()).rows ?? [];

const nearMisses = rows
  .filter((r) => r.position > 10 && r.impressions >= 20)
  .sort((a, b) => b.impressions - a.impressions)
  .slice(0, 30);

const gaps = rows
  .filter((r) => toolWords.test(r.keys[0]) && !known.some((k) => r.keys[0].toLowerCase().includes(k)))
  .sort((a, b) => b.impressions - a.impressions)
  .slice(0, 30);

const fmt = (r) =>
  `${String(r.impressions).padStart(6)} impr  pos ${r.position.toFixed(1).padStart(5)}  ${r.keys[1].toUpperCase()}  ${r.keys[0]}`;

console.log("\nRanking below page one (improve these pages):\n");
nearMisses.forEach((r) => console.log(fmt(r)));
console.log("\nTool searches with no matching tool (candidates to build):\n");
gaps.forEach((r) => console.log(fmt(r)));
console.log(
  "\nBuild a new tool only when it can be genuinely useful on its own page. See TOOLS.md before adding one.\n",
);
