"use client";

import { useEffect, useMemo, useState } from "react";
import { longDate, num } from "@/lib/format";
import { currencies, type RatesSnapshot } from "@/lib/rates";
import { Field, guessRegion, n, NumberInput, ResultCard, useTrackUse } from "./shared";

const regionCode: Record<string, string> = { US: "USD", UK: "GBP", CA: "CAD", AU: "AUD", SG: "SGD", AE: "AED", EU: "EUR", NZ: "NZD" };

export function CurrencyConverter({ rates }: { rates: RatesSnapshot | null }) {
  const available = useMemo(() => currencies.filter((c) => rates?.perUsd[c.code]), [rates]);
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("GBP");

  useEffect(() => {
    const local = regionCode[guessRegion()];
    if (local && local !== "USD") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time default from the browser's time zone
      setTo(local);
    }
  }, []);

  const rate = rates ? (rates.perUsd[to] ?? 0) / (rates.perUsd[from] ?? 1) : 0;
  const converted = n(amount) * rate;
  useTrackUse("currency-converter", Boolean(rates) && n(amount) > 0);

  if (!rates) {
    return (
      <p className="notice">
        Today&apos;s rates couldn&apos;t be loaded. Please try again in a few minutes.
      </p>
    );
  }

  const quick = [1, 10, 50, 100, 500, 1000];

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Amount" htmlFor="fx-amt">
          <NumberInput id="fx-amt" value={amount} onChange={setAmount} />
        </Field>
        <Field label="From" htmlFor="fx-from">
          <select id="fx-from" value={from} onChange={(e) => setFrom(e.target.value)}>
            {available.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} · {c.name}
              </option>
            ))}
          </select>
        </Field>
        <button
          type="button"
          className="btn-ghost swap"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          aria-label="Swap currencies"
        >
          ⇅ Swap
        </button>
        <Field label="To" htmlFor="fx-to">
          <select id="fx-to" value={to} onChange={(e) => setTo(e.target.value)}>
            {available.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} · {c.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard
          primary
          label={`${num(n(amount), 2)} ${from} =`}
          value={`${num(converted, 4)} ${to}`}
          sub={`1 ${from} = ${num(rate, 6)} ${to} · 1 ${to} = ${num(rate ? 1 / rate : 0, 6)} ${from}`}
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{from}</th>
                <th>{to}</th>
              </tr>
            </thead>
            <tbody>
              {quick.map((q) => (
                <tr key={q}>
                  <td>{num(q, 0)}</td>
                  <td>{num(q * rate, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          European Central Bank reference rates for <time dateTime={rates.date}>{longDate(rates.date)}</time>, via
          Frankfurter. The UAE dirham uses its official peg of 3.6725 per US dollar. Banks and card providers add a
          margin, so the rate you&apos;re charged will differ.
        </p>
      </div>
    </div>
  );
}
