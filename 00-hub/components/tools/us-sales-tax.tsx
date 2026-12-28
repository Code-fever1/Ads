"use client";

import { useState } from "react";
import { salesTaxRate, usSalesTax } from "@/lib/figures";
import { money, num } from "@/lib/format";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

export function UsSalesTaxCalculator() {
  const [amount, setAmount] = useState("100");
  const [code, setCode] = useState("CA");
  const [local, setLocal] = useState("0");
  const [mode, setMode] = useState<"add" | "remove">("add");
  useTrackUse("us-sales-tax-calculator", n(amount) > 0);

  const state = usSalesTax.states.find((s) => s.code === code) ?? usSalesTax.states[0];
  const stateRate = salesTaxRate(state);
  const rate = (stateRate + n(local)) / 100;
  const net = mode === "add" ? n(amount) : n(amount) / (1 + rate);
  const gross = mode === "add" ? n(amount) * (1 + rate) : n(amount);
  const usd = (v: number) => money(v, "USD", 2);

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
        <Field label={mode === "add" ? "Price before tax" : "Total paid, with tax"} htmlFor="st-amt">
          <NumberInput id="st-amt" value={amount} onChange={setAmount} prefix="$" />
        </Field>
        <Field label="State" htmlFor="st-state" hint={state.note}>
          <select id="st-state" value={code} onChange={(e) => setCode(e.target.value)}>
            {usSalesTax.states.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="City and county rate" htmlFor="st-local" hint="Added on top of the state rate. Check your receipt.">
          <NumberInput id="st-local" value={local} onChange={setLocal} suffix="%" />
        </Field>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label={mode === "add" ? "Total with tax" : "Price before tax"} value={usd(mode === "add" ? gross : net)} />
        <div className="result-grid">
          <ResultCard label={`Tax at ${num(rate * 100, 3)}%`} value={usd(gross - net)} />
          <ResultCard label="Before tax" value={usd(net)} />
          <ResultCard label="With tax" value={usd(gross)} />
        </div>
        <p className="small">
          {state.name} state rate {num(stateRate, 3)}%{n(local) > 0 ? `, plus ${num(n(local), 3)}% local` : ""}. Some goods,
          such as groceries and clothing, are taxed differently in some states.
        </p>
      </div>
    </div>
  );
}
