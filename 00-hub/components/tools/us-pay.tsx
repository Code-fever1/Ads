"use client";

import { useMemo, useState } from "react";
import { bandTax, usFica, usYears, type FilingStatus } from "@/lib/figures";
import { money, pct } from "@/lib/format";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

const frequencies = [
  { v: 52, label: "Weekly" },
  { v: 26, label: "Every two weeks (biweekly)" },
  { v: 24, label: "Twice a month (semimonthly)" },
  { v: 12, label: "Monthly" },
  { v: 1, label: "Yearly" },
];

export function usTakeHome(input: {
  year: number;
  gross: number;
  status: FilingStatus;
  pretaxPct: number;
  statePct: number;
}) {
  const f = usYears.find((y) => y.year === input.year) ?? usYears[usYears.length - 1];
  const pretax = (input.gross * input.pretaxPct) / 100; // 401(k)/403(b): lowers income tax, not FICA
  const taxable = Math.max(input.gross - pretax - f.standardDeduction[input.status], 0);
  const federal = bandTax(taxable, f.brackets[input.status]);
  const socialSecurity = Math.min(input.gross, f.socialSecurityWageBase) * usFica.socialSecurityRate;
  const medicare =
    input.gross * usFica.medicareRate +
    Math.max(input.gross - usFica.additionalMedicareThreshold[input.status], 0) * usFica.additionalMedicareRate;
  const state = Math.max(input.gross - pretax, 0) * (input.statePct / 100);
  const net = input.gross - pretax - federal - socialSecurity - medicare - state;
  return { pretax, taxable, federal, socialSecurity, medicare, state, net, f };
}

export function UsPayCalculator({ defaultYear }: { defaultYear: number }) {
  const [year, setYear] = useState(String(defaultYear));
  const [salary, setSalary] = useState("75000");
  const [mode, setMode] = useState<"salary" | "hourly">("salary");
  const [hours, setHours] = useState("40");
  const [freq, setFreq] = useState("26");
  const [status, setStatus] = useState<FilingStatus>("single");
  const [pretaxPct, setPretaxPct] = useState("5");
  const [statePct, setStatePct] = useState("0");

  const gross = mode === "hourly" ? n(salary) * n(hours) * 52 : n(salary);
  const r = useMemo(
    () => usTakeHome({ year: Number(year), gross, status, pretaxPct: n(pretaxPct), statePct: n(statePct) }),
    [year, gross, status, pretaxPct, statePct],
  );
  useTrackUse("us-paycheck-calculator", gross > 0);

  const per = Math.max(n(freq), 1);
  const d = (v: number) => money(v, "USD", 2);
  const rows: [string, number][] = [
    ["Gross pay", gross],
    ["401(k) or other pre-tax savings", -r.pretax],
    ["Federal income tax", -r.federal],
    ["Social Security (6.2%)", -r.socialSecurity],
    ["Medicare (1.45%+)", -r.medicare],
    ["State and local income tax", -r.state],
    ["Take-home pay", r.net],
  ];

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Tax year" htmlFor="us-year">
          <select id="us-year" value={year} onChange={(e) => setYear(e.target.value)}>
            {usYears.map((y) => (
              <option key={y.year} value={y.year}>
                {y.year}
              </option>
            ))}
          </select>
        </Field>
        <Field label={mode === "hourly" ? "Hourly wage" : "Annual salary"} htmlFor="us-sal">
          <div className="inline">
            <NumberInput id="us-sal" value={salary} onChange={setSalary} prefix="$" />
            <select aria-label="Pay type" value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
              <option value="salary">per year</option>
              <option value="hourly">per hour</option>
            </select>
          </div>
        </Field>
        {mode === "hourly" ? (
          <Field label="Hours a week" htmlFor="us-hours">
            <NumberInput id="us-hours" value={hours} onChange={setHours} />
          </Field>
        ) : null}
        <Field label="Pay frequency" htmlFor="us-freq">
          <select id="us-freq" value={freq} onChange={(e) => setFreq(e.target.value)}>
            {frequencies.map((f) => (
              <option key={f.v} value={f.v}>
                {f.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Filing status" htmlFor="us-status">
          <select id="us-status" value={status} onChange={(e) => setStatus(e.target.value as FilingStatus)}>
            <option value="single">Single</option>
            <option value="married">Married filing jointly</option>
            <option value="head">Head of household</option>
          </select>
        </Field>
        <Field label="401(k) contribution" htmlFor="us-401k" hint="Traditional (pre-tax), as % of pay.">
          <NumberInput id="us-401k" value={pretaxPct} onChange={setPretaxPct} suffix="%" />
        </Field>
        <Field
          label="State and local income tax"
          htmlFor="us-state"
          hint="0% in states such as Texas, Florida, Washington and Nevada. Elsewhere, enter your effective rate."
        >
          <NumberInput id="us-state" value={statePct} onChange={setStatePct} suffix="%" />
        </Field>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="Take-home pay per paycheck" value={d(r.net / per)} sub={`${d(r.net)} a year`} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Per paycheck</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, v]) => (
                <tr key={label} className={label === "Take-home pay" ? "total" : undefined}>
                  <td>{label}</td>
                  <td>{d(v / per)}</td>
                  <td>{d(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          Federal taxable income {d(r.taxable)} after the {d(r.f.standardDeduction[status])} standard deduction.
          Effective federal rate {pct(gross > 0 ? r.federal / gross : 0)}. Estimates assume a full year at this pay and
          no other income, credits or itemized deductions.
        </p>
      </div>
    </div>
  );
}
