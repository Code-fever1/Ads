export type CurrencyCode = "USD" | "GBP" | "EUR" | "CAD" | "AUD" | "SGD" | "AED" | "NZD";

export const moneyCurrencies: { code: CurrencyCode; label: string }[] = [
  { code: "USD", label: "US$ (USD)" },
  { code: "GBP", label: "£ (GBP)" },
  { code: "EUR", label: "€ (EUR)" },
  { code: "CAD", label: "C$ (CAD)" },
  { code: "AUD", label: "A$ (AUD)" },
  { code: "SGD", label: "S$ (SGD)" },
  { code: "AED", label: "AED (UAE dirham)" },
  { code: "NZD", label: "NZ$ (NZD)" },
];

const localeFor: Record<string, string> = {
  USD: "en-US",
  GBP: "en-GB",
  EUR: "en-IE",
  CAD: "en-CA",
  AUD: "en-AU",
  SGD: "en-SG",
  AED: "en-AE",
  NZD: "en-NZ",
};

export function money(value: number, currency: string, decimals = 2): string {
  if (!Number.isFinite(value)) return "–";
  return new Intl.NumberFormat(localeFor[currency] ?? "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function num(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "–";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: decimals }).format(value);
}

export function pct(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return "–";
  return `${(value * 100).toFixed(decimals)}%`;
}

export function bytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

/** Long date in British/international style, e.g. 27 December 2026. */
export function longDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
}

/** Parse a user-typed number, allowing commas and currency symbols. */
export function parseAmount(input: string): number {
  const cleaned = input.replace(/[^0-9.\-]/g, "");
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}
