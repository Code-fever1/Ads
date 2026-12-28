"use client";

import { useState } from "react";
import { ca2027, type CaProvinceCode } from "@/lib/figures";
import { money } from "@/lib/format";
import { canadaTakeHome } from "@/lib/pay";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

export function CaPayCalculator() {
  const [salary, setSalary] = useState("75000");
  const [province, setProvince] = useState<CaProvinceCode>("ON");
  const [rrsp, setRrsp] = useState("0");
  const [freq, setFreq] = useState("26");
  const r = canadaTakeHome({ gross: n(salary), province, rrsp: n(rrsp) });
  useTrackUse("canada-pay-calculator", r.gross > 0);

  const per = Math.max(n(freq), 1);
  const c = (v: number) => money(v, "CAD", 2);
  const rows: [string, number][] = [
    ["Gross pay", r.gross],
    ...(r.rrsp ? ([["RRSP contribution", -r.rrsp]] as [string, number][]) : []),
    ["Federal income tax", -r.federal],
    [province === "ON" ? "Ontario tax and health premium" : "Provincial or territorial tax", -r.provincial],
    ["CPP contributions", -(r.cpp + r.cpp2)],
    ["EI premiums", -r.ei],
    ["Take-home pay", r.takeHome],
  ];

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Salary a year" htmlFor="ca-sal">
          <NumberInput id="ca-sal" value={salary} onChange={setSalary} prefix="$" />
        </Field>
        <Field label="Province or territory" htmlFor="ca-prov" hint="Quebec is not covered: it has its own system.">
          <select id="ca-prov" value={province} onChange={(e) => setProvince(e.target.value as CaProvinceCode)}>
            {Object.entries(ca2027.provinces).map(([code, p]) => (
              <option key={code} value={code}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Pay frequency" htmlFor="ca-freq">
          <select id="ca-freq" value={freq} onChange={(e) => setFreq(e.target.value)}>
            <option value="52">Weekly</option>
            <option value="26">Every two weeks</option>
            <option value="24">Twice a month</option>
            <option value="12">Monthly</option>
          </select>
        </Field>
        <Field label="RRSP from your pay, a year" htmlFor="ca-rrsp">
          <NumberInput id="ca-rrsp" value={rrsp} onChange={setRrsp} prefix="$" />
        </Field>
      </div>
      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="Take-home per pay" value={c(r.takeHome / per)} sub={`${c(r.takeHome)} a year`} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Per pay</th>
                <th scope="col">Year</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, value], i) => (
                <tr key={label} className={i === rows.length - 1 ? "total" : ""}>
                  <td>{label}</td>
                  <td>{c(value / per)}</td>
                  <td>{c(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
