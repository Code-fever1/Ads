"use client";

import { useMemo, useState } from "react";
import { money, moneyCurrencies, type CurrencyCode } from "@/lib/format";
import { monthlyPayment } from "./mortgage";
import { currencySymbol, Field, n, NumberInput, ResultCard, useLocalCurrency, useTrackUse } from "./shared";

function payoff(balance: number, monthlyRate: number, payment: number) {
  let months = 0;
  let interest = 0;
  while (balance > 0.005 && months < 1200) {
    const i = balance * monthlyRate;
    if (payment <= i) return { months: Infinity, interest: Infinity };
    interest += i;
    balance = balance + i - payment;
    months++;
  }
  return { months, interest };
}

export function LoanCalculator() {
  const [currency, setCurrency] = useLocalCurrency("USD");
  const [amount, setAmount] = useState("25000");
  const [rate, setRate] = useState("7.9");
  const [term, setTerm] = useState("5");
  const [termUnit, setTermUnit] = useState<"years" | "months">("years");
  const [extra, setExtra] = useState("0");

  const r = useMemo(() => {
    const principal = n(amount);
    const months = Math.round(termUnit === "years" ? n(term) * 12 : n(term));
    const mr = n(rate) / 100 / 12;
    const payment = monthlyPayment(principal, n(rate) / 100, months);
    const base = payoff(principal, mr, payment);
    const withExtra = n(extra) > 0 ? payoff(principal, mr, payment + n(extra)) : base;
    return { principal, months, payment, base, withExtra };
  }, [amount, rate, term, termUnit, extra]);

  useTrackUse("loan-calculator", r.payment > 0);
  const sym = currencySymbol(currency);
  const m = (v: number, d = 2) => money(v, currency, d);
  const savedMonths = r.base.months - r.withExtra.months;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Currency" htmlFor="l-cur">
          <select id="l-cur" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {moneyCurrencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Loan amount" htmlFor="l-amt">
          <NumberInput id="l-amt" value={amount} onChange={setAmount} prefix={sym} />
        </Field>
        <Field label="Interest rate (APR)" htmlFor="l-rate">
          <NumberInput id="l-rate" value={rate} onChange={setRate} suffix="% a year" />
        </Field>
        <Field label="Loan term" htmlFor="l-term">
          <div className="inline">
            <NumberInput id="l-term" value={term} onChange={setTerm} />
            <select aria-label="Term unit" value={termUnit} onChange={(e) => setTermUnit(e.target.value as "years" | "months")}>
              <option value="years">years</option>
              <option value="months">months</option>
            </select>
          </div>
        </Field>
        <Field label="Extra payment each month" htmlFor="l-extra" hint="Optional. See how much sooner you'd be debt-free.">
          <NumberInput id="l-extra" value={extra} onChange={setExtra} prefix={sym} />
        </Field>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="Monthly payment" value={m(r.payment)} sub={`${r.months} payments`} />
        <div className="result-grid">
          <ResultCard label="Total interest" value={m(r.base.interest, 0)} />
          <ResultCard label="Total you repay" value={m(r.principal + r.base.interest, 0)} />
          {n(extra) > 0 && Number.isFinite(r.withExtra.months) ? (
            <>
              <ResultCard
                label="With extra payments"
                value={`${Math.floor(r.withExtra.months / 12)} yr ${r.withExtra.months % 12} mo`}
                sub={`${savedMonths} months sooner`}
              />
              <ResultCard label="Interest saved" value={m(r.base.interest - r.withExtra.interest, 0)} />
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
