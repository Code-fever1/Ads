#!/usr/bin/env node
/**
 * Refreshes data/api-prices.json and records what changed in
 * data/api-price-changes.json. Run from 01-ai-tools:
 *   node scripts/update-api-prices.mjs
 *
 * Source: the LiteLLM open price list (MIT licence, (c) Berri AI), which links
 * each provider's own pricing page. Only first-party providers are kept.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const SOURCE = "https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json";
const PROVIDERS = {
  anthropic: "anthropic",
  openai: "openai",
  gemini: "google",
  xai: "xai",
  mistral: "mistral",
  deepseek: "deepseek",
  cohere_chat: "cohere",
  perplexity: "perplexity",
};
// Snapshots, previews and special-purpose variants would bury the main models.
const VARIANT = /-(healthcare|law|cyber|gv\d)$|-\d{4}-|gemma|genie|robotics|^zai-/;
const SKIP = /(^|[-/])(ft:|latest|preview|exp|experimental|beta|audio|realtime|search|transcribe|tts|image|embedding|guard|moderation|vibe|cli|chat-latest)|\d{4}-\d{2}-\d{2}|-\d{8}$|-(0[1-9]|1[0-2])\d{2}$|-2[3-9](0[1-9]|1[0-2])$|perplexity\/pplx|sonar-(small|medium)/;

const today = new Date().toISOString().slice(0, 10);
const file = (name) => new URL(`../data/${name}`, import.meta.url);
const read = (name, fallback) => (existsSync(file(name)) ? JSON.parse(readFileSync(file(name), "utf8")) : fallback);
const perMillion = (v) => (typeof v === "number" && v > 0 ? Number((v * 1e6).toPrecision(6)) : null);

const response = await fetch(SOURCE, { signal: AbortSignal.timeout(60_000) });
if (!response.ok) throw new Error(`price list failed ${response.status}`);
const raw = await response.json();

const byId = new Map();
for (const [key, m] of Object.entries(raw)) {
  const provider = PROVIDERS[m.litellm_provider];
  if (!provider || (m.mode !== "chat" && m.mode !== "responses")) continue;
  const id = key.replace(/^[a-z_]+\//, "");
  if (SKIP.test(key) || VARIANT.test(id) || id.includes("/")) continue;
  // Perplexity's list also prices other makers' models it hosts.
  if (provider === "perplexity" && !id.startsWith("sonar")) continue;
  if (m.deprecation_date && m.deprecation_date < today) continue;
  const input = perMillion(m.input_cost_per_token);
  const output = perMillion(m.output_cost_per_token);
  if (input === null || output === null) continue;
  byId.set(`${provider}/${id}`, {
    provider,
    id,
    input,
    output,
    cached: perMillion(m.cache_read_input_token_cost),
    context: m.max_input_tokens ?? null,
    maxOutput: m.max_output_tokens ?? null,
    retires: m.deprecation_date ?? null,
    source: typeof m.source === "string" && m.source.startsWith("https://") ? m.source : null,
  });
}
const models = [...byId.values()].sort((a, b) => a.provider.localeCompare(b.provider) || a.id.localeCompare(b.id));

const previous = read("api-prices.json", null);
const changes = read("api-price-changes.json", []);
if (models.length < 40) throw new Error(`only ${models.length} models: the source looks broken`);

if (previous) {
  if (models.length < previous.models.length * 0.6) {
    throw new Error(`model count fell from ${previous.models.length} to ${models.length}; not saving`);
  }
  const before = new Map(previous.models.map((m) => [`${m.provider}/${m.id}`, m]));
  const found = [];
  for (const m of models) {
    const old = before.get(`${m.provider}/${m.id}`);
    if (!old) found.push({ date: today, type: "new", provider: m.provider, id: m.id, input: m.input, output: m.output });
    else if (old.input !== m.input || old.output !== m.output) {
      found.push({ date: today, type: "price", provider: m.provider, id: m.id, input: m.input, output: m.output, was: { input: old.input, output: old.output } });
    }
  }
  if (found.filter((c) => c.type === "price").length > previous.models.length * 0.3) {
    throw new Error("more than 30% of prices changed at once; check the source by hand");
  }
  changes.unshift(...found);
  console.log(`${found.length} changes`);
}

const same = previous && JSON.stringify(previous.models) === JSON.stringify(models);
if (same) {
  console.log("no change");
} else {
  writeFileSync(file("api-prices.json"), `${JSON.stringify({ updatedOn: today, models }, null, 1)}\n`);
  writeFileSync(file("api-price-changes.json"), `${JSON.stringify(changes.slice(0, 300), null, 1)}\n`);
  console.log(`saved ${models.length} models`);
}
