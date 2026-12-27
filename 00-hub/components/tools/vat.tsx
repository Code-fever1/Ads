"use client";

import { useEffect, useMemo, useState } from "react";
import { salesTax } from "@/lib/figures";
import { num } from "@/lib/format";
import { Field, guessRegion, n, NumberInput, ResultCard, useTrackUse } from "./shared";

const groups = Array.from(new Set(salesTax.rates.map((r) => r.group)));

const regionDefault: Record<string, string> = { UK: "uk-standard", AE: "ae", SG: "sg", AU: "au", CA: "ca-on" };

export function VatCalculator() {
  const [amount, setAmount] = useState("100");
  const [rateId, setRateId] = useState("uk-standard");
  const [custom, setCustom] = useState("8.25");
  const [mode, setMode] = useState<"add" | "remove">("add");

  useEffect(() => {
    const id = regionDefault[guessRegion()];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time default from the browser's time zone
    if (id) setRateId(id);
  }, []);

  const rate = rateId === "custom" ? n(custom) / 100 : (salesTax.rates.find((r) => r.id === rateId)?.rate ?? 0);
  const r = useMemo(() => {
    const a = n(amount);
    if (mode === "add") return { net: a, tax: a * rate, gross: a * (1 + rate) };
    const net = a / (1 + rate);
    return { net, tax: a - net, gross: a };
  }, [amount, rate, mode]);
  useTrackUse("vat-gst-calculator", n(amount) > 0);

  const f = (v: number) => num(v, 2);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <div className="segmented" role="radiogroup" aria-label="Mode">
          <button type="button" role="radio" aria-checked={mode === "add"} className={mode === "add" ? "on" : ""} onClick={() => setMode("add")}>
            Add tax
          </button>
          <button type="button" role="radio" aria-checked={mode === "remove"} className={mode === "remove" ? "on" : ""} onClick={() => setMode("remove")}>
            Remove tax
          </button>
        </div>
        <Field label={mode === "add" ? "Price before tax" : "Price including tax"} htmlFor="v-amt">
          <NumberInput id="v-amt" value={amount} onChange={setAmount} />
        </Field>
        <Field label="Tax rate" htmlFor="v-rate">
          <select id="v-rate" value={rateId} onChange={(e) => setRateId(e.target.value)}>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {salesTax.rates
                  .filter((r) => r.group === g)
                  .map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
              </optgroup>
            ))}
            <option value="custom">Custom rate (US sales tax, EU VAT…)</option>
          </select>
        </Field>
        {rateId === "custom" ? (
          <Field label="Custom rate" htmlFor="v-custom">
            <NumberInput id="v-custom" value={custom} onChange={setCustom} suffix="%" />
          </Field>
        ) : null}
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label={mode === "add" ? "Price including tax" : "Price before tax"} value={f(mode === "add" ? r.gross : r.net)} />
        <div className="result-grid">
          <ResultCard label={`Tax at ${num(rate * 100, 3)}%`} value={f(r.tax)} />
          <ResultCard label="Before tax" value={f(r.net)} />
          <ResultCard label="Including tax" value={f(r.gross)} />
        </div>
      </div>
    </div>
  );
}
