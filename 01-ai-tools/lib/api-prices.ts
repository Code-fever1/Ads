/** API prices from data/api-prices.json (refresh with scripts/update-api-prices.mjs). */
import changesData from "@/data/api-price-changes.json";
import data from "@/data/api-prices.json";

export type ApiModel = {
  provider: string;
  id: string;
  /** US dollars per million tokens. */
  input: number;
  output: number;
  cached: number | null;
  context: number | null;
  maxOutput: number | null;
  retires: string | null;
  source: string | null;
};

export type PriceChange = {
  date: string;
  type: "new" | "price";
  provider: string;
  id: string;
  input: number;
  output: number;
  was?: { input: number; output: number };
};

export const providers = [
  { slug: "anthropic", company: "Anthropic", family: "Claude" },
  { slug: "openai", company: "OpenAI", family: "OpenAI" },
  { slug: "google", company: "Google", family: "Gemini" },
  { slug: "xai", company: "xAI", family: "Grok" },
  { slug: "mistral", company: "Mistral", family: "Mistral" },
  { slug: "deepseek", company: "DeepSeek", family: "DeepSeek" },
  { slug: "cohere", company: "Cohere", family: "Cohere" },
  { slug: "perplexity", company: "Perplexity", family: "Perplexity Sonar" },
];

export const models = data.models as ApiModel[];
export const pricesUpdatedOn = data.updatedOn;
export const priceChanges = changesData as PriceChange[];

export const modelsFor = (provider: string) =>
  models.filter((m) => m.provider === provider).sort((a, b) => b.output - a.output || a.id.localeCompare(b.id));

export const providerName = (slug: string) => providers.find((p) => p.slug === slug)?.company ?? slug;

export const usd = (value: number | null) => (value === null ? "–" : `$${Number(value.toPrecision(4))}`);

export const tokens = (value: number | null) =>
  value === null ? "–" : value >= 1_000_000 ? `${Number((value / 1_000_000).toPrecision(3))}M` : `${Math.round(value / 1000)}K`;

/** The example workload used across these pages. */
export const EXAMPLE = { requestsADay: 1000, inputTokens: 2000, outputTokens: 500 };

export function monthlyCost(model: ApiModel, load = EXAMPLE) {
  return (30 * load.requestsADay * (load.inputTokens * model.input + load.outputTokens * model.output)) / 1_000_000;
}
