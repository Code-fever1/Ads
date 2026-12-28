"use client";

import { useMemo, useState } from "react";
import { au2026 } from "@/lib/figures";
import { money } from "@/lib/format";
import { auTakeHome } from "@/lib/pay";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

export function AuPayCalculator({ defaultSalary = 90000 }: { defaultSalary?: number }) {
  const [salary, setSalary] = useState(String(defaultSalary));
  const [includesSuper, setIncludesSuper] = useState(false);
  const [period, setPeriod] = useState("1");

  const r = useMemo(() => {
    const entered = n(salary) * n(period);
    const base = includesSuper ? entered / (1 + au2026.superGuarantee) : entered;
    const superAmt = base * au2026.superGuarantee;
    return { base, superAmt, ...auTakeHome(base) };
  }, [salary, includesSuper, period]);
  useTrackUse("australia-pay-calculator", r.base > 0);

  const a = (v: number) => money(v, "AUD", 2);
  const rows: [string, number][] = [
    ["Taxable salary", r.base],
    ["Income tax (after offset)", -r.incomeTax],
    ["Medicare levy", -r.medicare],
    ["Take-home pay", r.net],
  ];

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Salary" htmlFor="au-sal">
          <div className="inline">
            <NumberInput id="au-sal" value={salary} onChange={setSalary} prefix="$" />
            <select aria-label="Salary period" value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="1">per year</option>
              <option value="12">per month</option>
              <option value="26">per fortnight</option>
              <option value="52">per week</option>
            </select>
          </div>
        </Field>
        <label className="check">
          <input type="checkbox" checked={includesSuper} onChange={(e) => setIncludesSuper(e.target.checked)} /> This figure
          includes super (total package)
        </label>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="Take-home pay each fortnight" value={a(r.net / 26)} sub={`${a(r.net)} a year · ${a(r.net / 12)} a month`} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Year</th>
                <th>Month</th>
                <th>Fortnight</th>
                <th>Week</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, v]) => (
                <tr key={label} className={label === "Take-home pay" ? "total" : undefined}>
                  <td>{label}</td>
                  <td>{a(v)}</td>
                  <td>{a(v / 12)}</td>
                  <td>{a(v / 26)}</td>
                  <td>{a(v / 52)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="result-grid">
          <ResultCard label="Low income tax offset" value={a(r.lito)} />
          <ResultCard label="Employer super (12%)" value={a(r.superAmt)} sub="Paid into your fund, on top of salary" />
        </div>
        <p className="small">
          For Australian residents with the tax-free threshold claimed for the full year. Leaves out HELP or
          study-loan repayments, the Medicare levy surcharge, salary sacrifice and other offsets.
        </p>
      </div>
    </div>
  );
}
