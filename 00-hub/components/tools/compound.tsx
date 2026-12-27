"use client";

import { useMemo, useState } from "react";
import { money, moneyCurrencies, type CurrencyCode } from "@/lib/format";
import { currencySymbol, Field, n, NumberInput, ResultCard, useLocalCurrency, useTrackUse } from "./shared";

const frequencies = [
  { v: 1, label: "Yearly" },
  { v: 4, label: "Quarterly" },
  { v: 12, label: "Monthly" },
  { v: 365, label: "Daily" },
];

export function CompoundInterestCalculator() {
  const [currency, setCurrency] = useLocalCurrency("USD");
  const [initial, setInitial] = useState("10000");
  const [monthly, setMonthly] = useState("300");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("20");
  const [freq, setFreq] = useState("12");

  const r = useMemo(() => {
    const P = n(initial);
    const pmt = n(monthly);
    const annual = n(rate) / 100;
    const k = Math.max(n(freq), 1);
    const Y = Math.min(Math.max(Math.round(n(years)), 0), 100);
    // Simulate month by month: deposits at month end, interest credited k times a year
    // using the equivalent monthly growth factor.
    const monthlyFactor = Math.pow(1 + annual / k, k / 12);
    let balance = P;
    let deposits = P;
    const rows: { year: number; deposits: number; interest: number; balance: number }[] = [];
    for (let y = 1; y <= Y; y++) {
      for (let mth = 0; mth < 12; mth++) {
        balance = balance * monthlyFactor + pmt;
        deposits += pmt;
      }
      rows.push({ year: y, deposits, interest: balance - deposits, balance });
    }
    return { balance, deposits, interest: balance - deposits, rows, Y };
  }, [initial, monthly, rate, years, freq]);

  useTrackUse("compound-interest-calculator", r.Y > 0 && r.balance > 0);
  const sym = currencySymbol(currency);
  const m = (v: number, d = 0) => money(v, currency, d);
  const maxBal = r.rows.length ? r.rows[r.rows.length - 1].balance : 1;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Currency" htmlFor="c-cur">
          <select id="c-cur" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {moneyCurrencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Starting amount" htmlFor="c-init">
          <NumberInput id="c-init" value={initial} onChange={setInitial} prefix={sym} />
        </Field>
        <Field label="Monthly deposit" htmlFor="c-pmt">
          <NumberInput id="c-pmt" value={monthly} onChange={setMonthly} prefix={sym} />
        </Field>
        <Field label="Interest rate or expected return" htmlFor="c-rate" hint="Yearly. Past returns don't guarantee future ones.">
          <NumberInput id="c-rate" value={rate} onChange={setRate} suffix="% a year" />
        </Field>
        <Field label="Years" htmlFor="c-years">
          <NumberInput id="c-years" value={years} onChange={setYears} max={100} />
        </Field>
        <Field label="Compounding" htmlFor="c-freq">
          <select id="c-freq" value={freq} onChange={(e) => setFreq(e.target.value)}>
            {frequencies.map((f) => (
              <option key={f.v} value={f.v}>
                {f.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label={`Balance after ${r.Y} years`} value={m(r.balance)} />
        <div className="result-grid">
          <ResultCard label="You put in" value={m(r.deposits)} />
          <ResultCard label="Interest earned" value={m(r.interest)} />
        </div>
        {r.rows.length ? (
          <div className="bars" role="img" aria-label="Balance growth by year">
            {r.rows.map((row) => (
              <div key={row.year} className="bar" title={`Year ${row.year}: ${m(row.balance)}`}>
                <span className="bar-dep" style={{ height: `${(row.deposits / maxBal) * 100}%` }} />
                <span className="bar-int" style={{ height: `${(row.interest / maxBal) * 100}%` }} />
              </div>
            ))}
          </div>
        ) : null}
        <p className="legend">
          <span className="key key-dep" /> Deposits <span className="key key-int" /> Interest
        </p>
        <details>
          <summary>Year-by-year table</summary>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Deposits</th>
                  <th>Interest</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td>{m(row.deposits)}</td>
                    <td>{m(row.interest)}</td>
                    <td>{m(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}
