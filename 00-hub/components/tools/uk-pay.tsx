"use client";

import { useMemo, useState } from "react";
import { bandTax, uk2026 } from "@/lib/figures";
import { money } from "@/lib/format";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

type Plan = keyof typeof uk2026.studentLoans;

export function ukTakeHome(input: {
  gross: number;
  scotland: boolean;
  pensionPct: number;
  salarySacrifice: boolean;
  plan: Plan;
  postgrad: boolean;
}) {
  const f = uk2026;
  const pension = (input.gross * input.pensionPct) / 100;
  // Net pay and salary sacrifice both reduce income for tax; only salary sacrifice reduces NI-able pay.
  const taxableIncome = Math.max(input.gross - pension, 0);
  const niPay = input.salarySacrifice ? taxableIncome : input.gross;

  const allowance = Math.max(f.personalAllowance - Math.max(taxableIncome - f.taperStart, 0) / 2, 0);
  const taxable = Math.max(taxableIncome - allowance, 0);
  const incomeTax = bandTax(taxable, input.scotland ? f.scotland : f.rUK);

  const ni =
    Math.max(Math.min(niPay, f.ni.upperEarningsLimit) - f.ni.primaryThreshold, 0) * f.ni.mainRate +
    Math.max(niPay - f.ni.upperEarningsLimit, 0) * f.ni.upperRate;

  const plan = f.studentLoans[input.plan];
  // Student loan repayments use the same pay as National Insurance.
  const slPay = niPay;
  const studentLoan = plan ? Math.max(slPay - plan.threshold, 0) * plan.rate : 0;
  const postgrad = input.postgrad ? Math.max(slPay - f.postgrad.threshold, 0) * f.postgrad.rate : 0;

  const takeHome = input.gross - pension - incomeTax - ni - studentLoan - postgrad;
  return { allowance, incomeTax, ni, studentLoan, postgrad, pension, takeHome };
}

export function UkPayCalculator() {
  const [salary, setSalary] = useState("35000");
  const [period, setPeriod] = useState<"year" | "month" | "week" | "hour">("year");
  const [hours, setHours] = useState("37.5");
  const [region, setRegion] = useState<"rUK" | "scotland">("rUK");
  const [pensionPct, setPensionPct] = useState("5");
  const [sacrifice, setSacrifice] = useState(false);
  const [plan, setPlan] = useState<Plan>("none");
  const [postgrad, setPostgrad] = useState(false);

  const gross = useMemo(() => {
    const v = n(salary);
    if (period === "month") return v * 12;
    if (period === "week") return v * 52;
    if (period === "hour") return v * n(hours) * 52;
    return v;
  }, [salary, period, hours]);

  const r = useMemo(
    () => ukTakeHome({ gross, scotland: region === "scotland", pensionPct: n(pensionPct), salarySacrifice: sacrifice, plan, postgrad }),
    [gross, region, pensionPct, sacrifice, plan, postgrad],
  );
  useTrackUse("uk-take-home-pay-calculator", gross > 0);

  const rows: [string, number][] = [
    ["Gross pay", gross],
    ["Income Tax", -r.incomeTax],
    ["National Insurance", -r.ni],
    ["Pension", -r.pension],
    ...(r.studentLoan ? ([["Student loan", -r.studentLoan]] as [string, number][]) : []),
    ...(r.postgrad ? ([["Postgraduate loan", -r.postgrad]] as [string, number][]) : []),
    ["Take-home pay", r.takeHome],
  ];
  const g = (v: number) => money(v, "GBP", 2);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Salary" htmlFor="uk-sal">
          <div className="inline">
            <NumberInput id="uk-sal" value={salary} onChange={setSalary} prefix="£" />
            <select aria-label="Salary period" value={period} onChange={(e) => setPeriod(e.target.value as typeof period)}>
              <option value="year">per year</option>
              <option value="month">per month</option>
              <option value="week">per week</option>
              <option value="hour">per hour</option>
            </select>
          </div>
        </Field>
        {period === "hour" ? (
          <Field label="Hours a week" htmlFor="uk-hours">
            <NumberInput id="uk-hours" value={hours} onChange={setHours} />
          </Field>
        ) : null}
        <Field label="Where you live" htmlFor="uk-region">
          <select id="uk-region" value={region} onChange={(e) => setRegion(e.target.value as typeof region)}>
            <option value="rUK">England, Wales or Northern Ireland</option>
            <option value="scotland">Scotland</option>
          </select>
        </Field>
        <Field label="Workplace pension" htmlFor="uk-pen" hint="Your own contribution, as % of salary.">
          <NumberInput id="uk-pen" value={pensionPct} onChange={setPensionPct} suffix="%" />
        </Field>
        <label className="check">
          <input type="checkbox" checked={sacrifice} onChange={(e) => setSacrifice(e.target.checked)} /> Pension is salary sacrifice
        </label>
        <Field label="Student loan" htmlFor="uk-plan">
          <select id="uk-plan" value={plan} onChange={(e) => setPlan(e.target.value as Plan)}>
            <option value="none">None</option>
            <option value="plan1">Plan 1</option>
            <option value="plan2">Plan 2</option>
            <option value="plan4">Plan 4 (Scotland)</option>
            <option value="plan5">Plan 5</option>
          </select>
        </Field>
        <label className="check">
          <input type="checkbox" checked={postgrad} onChange={(e) => setPostgrad(e.target.checked)} /> I repay a Postgraduate Loan
        </label>
      </div>

      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="Take-home pay each month" value={g(r.takeHome / 12)} sub={`${g(r.takeHome)} a year`} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Year</th>
                <th>Month</th>
                <th>Week</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, v]) => (
                <tr key={label} className={label === "Take-home pay" ? "total" : undefined}>
                  <td>{label}</td>
                  <td>{g(v)}</td>
                  <td>{g(v / 12)}</td>
                  <td>{g(v / 52)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          Personal Allowance used: {g(r.allowance)}. Assumes tax code 1257L, a full year at this salary, and
          category A National Insurance.
        </p>
      </div>
    </div>
  );
}
