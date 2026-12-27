"use client";

import { useMemo, useState } from "react";
import { money, moneyCurrencies, type CurrencyCode } from "@/lib/format";
import { currencySymbol, Field, n, NumberInput, ResultCard, useLocalCurrency, useTrackUse } from "./shared";

export function monthlyPayment(principal: number, annualRate: number, months: number): number {
  if (months <= 0) return 0;
  const r = annualRate / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function MortgageCalculator() {
  const [currency, setCurrency] = useLocalCurrency("USD");
  const [price, setPrice] = useState("400000");
  const [down, setDown] = useState("20");
  const [downMode, setDownMode] = useState<"pct" | "amt">("pct");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");
  const [taxPct, setTaxPct] = useState("1.1");
  const [insurance, setInsurance] = useState("1500");
  const [hoa, setHoa] = useState("0");
  const [pmiPct, setPmiPct] = useState("0.5");
  const [showSchedule, setShowSchedule] = useState(false);

  const r = useMemo(() => {
    const homePrice = n(price);
    const downAmt = downMode === "pct" ? (homePrice * n(down)) / 100 : n(down);
    const loan = Math.max(homePrice - downAmt, 0);
    const months = Math.round(n(years) * 12);
    const pi = monthlyPayment(loan, n(rate) / 100, months);
    const tax = (homePrice * n(taxPct)) / 100 / 12;
    const ins = n(insurance) / 12;
    const ltv = homePrice > 0 ? loan / homePrice : 0;
    const pmi = ltv > 0.8 ? (loan * n(pmiPct)) / 100 / 12 : 0;
    const total = pi + tax + ins + n(hoa) + pmi;

    // Yearly amortization
    const schedule: { year: number; interest: number; principal: number; balance: number }[] = [];
    let balance = loan;
    const mr = n(rate) / 100 / 12;
    let totalInterest = 0;
    for (let y = 1; y <= Math.ceil(months / 12); y++) {
      let yi = 0;
      let yp = 0;
      for (let m = 0; m < 12 && balance > 0.005; m++) {
        const interest = balance * mr;
        const principalPaid = Math.min(pi - interest, balance);
        balance -= principalPaid;
        yi += interest;
        yp += principalPaid;
      }
      totalInterest += yi;
      schedule.push({ year: y, interest: yi, principal: yp, balance: Math.max(balance, 0) });
    }
    return { loan, downAmt, pi, tax, ins, pmi, total, totalInterest, ltv, schedule, months };
  }, [price, down, downMode, rate, years, taxPct, insurance, hoa, pmiPct]);

  useTrackUse("mortgage-calculator", r.loan > 0 && r.pi > 0);
  const sym = currencySymbol(currency);
  const m = (v: number, d = 0) => money(v, currency, d);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Currency" htmlFor="m-cur">
          <select id="m-cur" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {moneyCurrencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Home price" htmlFor="m-price">
          <NumberInput id="m-price" value={price} onChange={setPrice} prefix={sym} />
        </Field>
        <Field label="Down payment (deposit)" htmlFor="m-down">
          <div className="inline">
            <NumberInput id="m-down" value={down} onChange={setDown} prefix={downMode === "amt" ? sym : undefined} suffix={downMode === "pct" ? "%" : undefined} />
            <select aria-label="Down payment as" value={downMode} onChange={(e) => setDownMode(e.target.value as "pct" | "amt")}>
              <option value="pct">%</option>
              <option value="amt">amount</option>
            </select>
          </div>
        </Field>
        <Field label="Interest rate" htmlFor="m-rate" hint="Use the rate from your lender's quote.">
          <NumberInput id="m-rate" value={rate} onChange={setRate} suffix="% a year" />
        </Field>
        <Field label="Loan term" htmlFor="m-years">
          <select id="m-years" value={years} onChange={(e) => setYears(e.target.value)}>
            {[10, 15, 20, 25, 30, 35, 40].map((y) => (
              <option key={y} value={y}>
                {y} years
              </option>
            ))}
          </select>
        </Field>
        <details className="more-inputs">
          <summary>Taxes, insurance and fees</summary>
          <Field label="Property tax" htmlFor="m-tax" hint="Yearly, as % of the home price. Set 0 if it isn't paid monthly.">
            <NumberInput id="m-tax" value={taxPct} onChange={setTaxPct} suffix="%" />
          </Field>
          <Field label="Home insurance" htmlFor="m-ins" hint="Yearly premium.">
            <NumberInput id="m-ins" value={insurance} onChange={setInsurance} prefix={sym} />
          </Field>
          <Field label="HOA, strata or service charge" htmlFor="m-hoa" hint="Monthly.">
            <NumberInput id="m-hoa" value={hoa} onChange={setHoa} prefix={sym} />
          </Field>
          <Field label="Mortgage insurance (PMI)" htmlFor="m-pmi" hint="Yearly, as % of the loan. Applied only while you borrow more than 80%.">
            <NumberInput id="m-pmi" value={pmiPct} onChange={setPmiPct} suffix="%" />
          </Field>
        </details>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="Monthly payment" value={m(r.total, 2)} sub={`Loan ${m(r.loan)} at ${rate || 0}% for ${years} years`} />
        <div className="result-grid">
          <ResultCard label="Principal and interest" value={m(r.pi, 2)} />
          <ResultCard label="Property tax" value={m(r.tax, 2)} />
          <ResultCard label="Insurance" value={m(r.ins, 2)} />
          <ResultCard label="Mortgage insurance" value={m(r.pmi, 2)} sub={r.ltv > 0.8 ? `You borrow ${Math.round(r.ltv * 100)}% of the price` : "Not needed at 20% down"} />
          <ResultCard label="Total interest" value={m(r.totalInterest)} />
          <ResultCard label="Total of loan payments" value={m(r.pi * r.months)} />
        </div>
        <button type="button" className="btn-ghost" onClick={() => setShowSchedule((s) => !s)}>
          {showSchedule ? "Hide" : "Show"} year-by-year schedule
        </button>
        {showSchedule ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Interest</th>
                  <th>Principal</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {r.schedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td>{m(row.interest)}</td>
                    <td>{m(row.principal)}</td>
                    <td>{m(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
