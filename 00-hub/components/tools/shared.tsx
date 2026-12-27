"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CurrencyCode } from "@/lib/format";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Sends one `tool_use` event per page view, the first time the tool gives a
 * result. Tag Manager forwards it to GA4; lib/popularity.ts reads it back to
 * rank tools on the home page. No personal data and no input values are sent.
 */
export function useTrackUse(slug: string, ready: boolean) {
  const sent = useRef(false);
  useEffect(() => {
    if (!ready || sent.current) return;
    sent.current = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "tool_use", tool_slug: slug });
  }, [ready, slug]);
}

export type Region = "US" | "UK" | "CA" | "AU" | "SG" | "AE" | "EU" | "NZ" | "OTHER";

/** Best guess at the visitor's region from their time zone. Runs only in the browser. */
export function guessRegion(): Region {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Europe/London" || tz === "Europe/Belfast") return "UK";
    if (tz === "Asia/Dubai") return "AE";
    if (tz === "Asia/Singapore") return "SG";
    if (tz.startsWith("Australia/")) return "AU";
    if (tz === "Pacific/Auckland") return "NZ";
    if (
      /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal|Moncton|Whitehorse|Yellowknife|Iqaluit)/.test(tz)
    )
      return "CA";
    if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky|North_Dakota)/.test(tz) || tz.startsWith("Pacific/Honolulu"))
      return "US";
    if (tz.startsWith("Europe/")) return "EU";
  } catch {
    // ignore
  }
  return "OTHER";
}

const regionCurrency: Partial<Record<Region, CurrencyCode>> = {
  US: "USD",
  UK: "GBP",
  CA: "CAD",
  AU: "AUD",
  SG: "SGD",
  AE: "AED",
  EU: "EUR",
  NZ: "NZD",
};

/** Currency picker state that defaults to the visitor's local currency after mount. */
export function useLocalCurrency(fallback: CurrencyCode = "USD") {
  const [currency, setCurrency] = useState<CurrencyCode>(fallback);
  const touched = useRef(false);
  useEffect(() => {
    if (touched.current) return;
    const local = regionCurrency[guessRegion()];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time default from the browser's time zone
    if (local) setCurrency(local);
  }, []);
  return [
    currency,
    (c: CurrencyCode) => {
      touched.current = true;
      setCurrency(c);
    },
  ] as const;
}

export function Field({
  label,
  hint,
  children,
  htmlFor,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div className="field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
}

export function NumberInput({
  id,
  value,
  onChange,
  prefix,
  suffix,
  step = "any",
  min = 0,
  max,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  step?: string;
  min?: number;
  max?: number;
}) {
  return (
    <div className="num-input">
      {prefix ? <span className="affix">{prefix}</span> : null}
      <input
        id={id}
        type="number"
        inputMode="decimal"
        value={value}
        step={step}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
      />
      {suffix ? <span className="affix">{suffix}</span> : null}
    </div>
  );
}

export function n(v: string): number {
  const x = parseFloat(v);
  return Number.isFinite(x) ? x : 0;
}

export function ResultCard({
  label,
  value,
  sub,
  primary = false,
}: {
  label: string;
  value: string;
  sub?: string;
  primary?: boolean;
}) {
  return (
    <div className={`result-card${primary ? " primary" : ""}`}>
      <span className="result-label">{label}</span>
      <span className="result-value">{value}</span>
      {sub ? <span className="result-sub">{sub}</span> : null}
    </div>
  );
}

export function currencySymbol(code: CurrencyCode): string {
  return (
    { USD: "$", GBP: "£", EUR: "€", CAD: "C$", AUD: "A$", SGD: "S$", AED: "AED", NZD: "NZ$" } as Record<CurrencyCode, string>
  )[code];
}
