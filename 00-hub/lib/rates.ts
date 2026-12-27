import { AED_PER_USD } from "@/lib/figures";

/**
 * Daily reference exchange rates.
 *
 * Source: Frankfurter (https://frankfurter.dev), which republishes the
 * European Central Bank's reference rates, no API key needed. The UAE dirham
 * is not in the ECB set, so it is derived from the official USD peg.
 *
 * Next.js caches the response and refetches it at most every 6 hours, so the
 * currency page refreshes itself without a deploy.
 */

export const RATES_REVALIDATE_SECONDS = 21600;

export const currencies = [
  { code: "USD", name: "US dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British pound" },
  { code: "CAD", name: "Canadian dollar" },
  { code: "AUD", name: "Australian dollar" },
  { code: "SGD", name: "Singapore dollar" },
  { code: "AED", name: "UAE dirham" },
  { code: "NZD", name: "New Zealand dollar" },
  { code: "CHF", name: "Swiss franc" },
  { code: "JPY", name: "Japanese yen" },
  { code: "CNY", name: "Chinese yuan" },
  { code: "HKD", name: "Hong Kong dollar" },
  { code: "INR", name: "Indian rupee" },
  { code: "SEK", name: "Swedish krona" },
  { code: "NOK", name: "Norwegian krone" },
  { code: "DKK", name: "Danish krone" },
  { code: "PLN", name: "Polish zloty" },
  { code: "MXN", name: "Mexican peso" },
  { code: "BRL", name: "Brazilian real" },
  { code: "ZAR", name: "South African rand" },
  { code: "KRW", name: "South Korean won" },
  { code: "PHP", name: "Philippine peso" },
  { code: "MYR", name: "Malaysian ringgit" },
  { code: "THB", name: "Thai baht" },
  { code: "IDR", name: "Indonesian rupiah" },
] as const;

export type RatesSnapshot = {
  /** ECB reference date, YYYY-MM-DD */
  date: string;
  /** Units of each currency per 1 USD */
  perUsd: Record<string, number>;
};

export async function getRates(): Promise<RatesSnapshot | null> {
  try {
    const res = await fetch("https://api.frankfurter.dev/v1/latest?base=USD", {
      next: { revalidate: RATES_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { date?: string; rates?: Record<string, number> };
    if (!json.rates || !json.date) return null;
    const perUsd: Record<string, number> = { USD: 1, ...json.rates, AED: AED_PER_USD };
    return { date: json.date, perUsd };
  } catch {
    return null;
  }
}
