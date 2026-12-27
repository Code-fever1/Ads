"use client";

import { useEffect, useMemo, useState } from "react";
import { uaeGratuity } from "@/lib/figures";
import { money } from "@/lib/format";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

const DAY_MS = 86400000;

export function gratuity(basic: number, start: Date, end: Date, unpaidDays: number) {
  const f = uaeGratuity;
  const totalDays = Math.max(Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1 - unpaidDays, 0);
  const years = totalDays / 365;
  const daily = basic / f.daysInMonthForDailyWage;
  if (years < f.minimumYears) {
    return { years, eligible: false, firstFive: 0, afterFive: 0, total: 0, capped: false, daily };
  }
  const firstYears = Math.min(years, 5);
  const laterYears = Math.max(years - 5, 0);
  const firstFive = firstYears * f.daysPerYearFirstFive * daily;
  const afterFive = laterYears * f.daysPerYearAfterFive * daily;
  const cap = basic * f.capMonths;
  const raw = firstFive + afterFive;
  return { years, eligible: true, firstFive, afterFive, total: Math.min(raw, cap), capped: raw > cap, daily };
}

function iso(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function GratuityCalculator() {
  const [basic, setBasic] = useState("8000");
  const [start, setStart] = useState("2021-03-01");
  const [end, setEnd] = useState("2026-12-31");

  useEffect(() => {
    // Default to today on the visitor's device (the page itself is pre-rendered).
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time default
    setEnd(iso(new Date()));
  }, []);
  const [unpaid, setUnpaid] = useState("0");

  const r = useMemo(() => {
    const s = new Date(`${start}T00:00:00Z`);
    const e = new Date(`${end}T00:00:00Z`);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return null;
    return gratuity(n(basic), s, e, n(unpaid));
  }, [basic, start, end, unpaid]);
  useTrackUse("uae-gratuity-calculator", Boolean(r && n(basic) > 0));

  const aed = (v: number) => money(v, "AED", 2);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Last basic monthly salary" htmlFor="g-basic" hint="Basic pay only, without housing, transport or other allowances.">
          <NumberInput id="g-basic" value={basic} onChange={setBasic} prefix="AED" />
        </Field>
        <Field label="First day of work" htmlFor="g-start">
          <input id="g-start" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </Field>
        <Field label="Last day of work" htmlFor="g-end">
          <input id="g-end" type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
        </Field>
        <Field label="Days of unpaid leave" htmlFor="g-unpaid" hint="Unpaid absence is not counted as service.">
          <NumberInput id="g-unpaid" value={unpaid} onChange={setUnpaid} />
        </Field>
      </div>

      <div className="calc-results" aria-live="polite">
        {!r ? (
          <p className="notice">Check the dates: the last day must be after the first.</p>
        ) : !r.eligible ? (
          <ResultCard primary label="Gratuity" value={aed(0)} sub={`${r.years.toFixed(2)} years of service. Gratuity starts after one full year.`} />
        ) : (
          <>
            <ResultCard primary label="End-of-service gratuity" value={aed(r.total)} sub={`${r.years.toFixed(2)} years of service`} />
            <div className="result-grid">
              <ResultCard label="First 5 years (21 days a year)" value={aed(r.firstFive)} />
              <ResultCard label="After 5 years (30 days a year)" value={aed(r.afterFive)} />
              <ResultCard label="One day's basic pay" value={aed(r.daily)} sub="Monthly basic ÷ 30" />
              {r.capped ? <ResultCard label="Capped at" value={aed(n(basic) * 24)} sub="Two years' basic pay" /> : null}
            </div>
          </>
        )}
        <p className="small">
          For private-sector employees under the UAE Labour Law. Free-zone rules (such as DIFC and ADGM) and UAE
          nationals covered by the pension law work differently.
        </p>
      </div>
    </div>
  );
}
