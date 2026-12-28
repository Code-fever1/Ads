"use client";

import { useMemo, useState } from "react";
import { money } from "@/lib/format";
import { ukTakeHome, type UkPlan } from "@/lib/pay";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

type Plan = UkPlan;

export function UkPayCalculator({
  defaultSalary = 35000,
  defaultPeriod = "year",
  defaultPension = 5,
}: {
  defaultSalary?: number;
  defaultPeriod?: "year" | "hour";
  defaultPension?: number;
}) {
  const [salary, setSalary] = useState(String(defaultSalary));
  const [period, setPeriod] = useState<"year" | "month" | "week" | "hour">(defaultPeriod);
  const [hours, setHours] = useState("37.5");
  const [region, setRegion] = useState<"rUK" | "scotland">("rUK");
  const [pensionPct, setPensionPct] = useState(String(defaultPension));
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
