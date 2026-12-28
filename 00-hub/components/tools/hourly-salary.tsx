"use client";

import { useState } from "react";
import { money } from "@/lib/format";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

export function HourlySalaryCalculator() {
  const [amount, setAmount] = useState("20");
  const [from, setFrom] = useState<"hour" | "day" | "week" | "month" | "year">("hour");
  const [hours, setHours] = useState("40");
  const [days, setDays] = useState("5");
  const [weeks, setWeeks] = useState("52");

  const hoursAWeek = Math.max(n(hours), 0);
  const daysAWeek = Math.max(n(days), 0);
  const weeksAYear = Math.min(Math.max(n(weeks), 0), 53);
  const value = Math.max(n(amount), 0);
  const perYear = {
    hour: value * hoursAWeek * weeksAYear,
    day: value * daysAWeek * weeksAYear,
    week: value * weeksAYear,
    month: value * 12,
    year: value,
  }[from];
  useTrackUse("hourly-to-salary-calculator", perYear > 0);

  const m = (v: number) => (Number.isFinite(v) ? money(v, "USD", 2).replace("$", "") : "–");

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Pay" htmlFor="hs-amount" hint="Any currency: the maths is the same.">
          <div className="inline">
            <NumberInput id="hs-amount" value={amount} onChange={setAmount} />
            <select aria-label="Pay period" value={from} onChange={(e) => setFrom(e.target.value as typeof from)}>
              <option value="hour">an hour</option>
              <option value="day">a day</option>
              <option value="week">a week</option>
              <option value="month">a month</option>
              <option value="year">a year</option>
            </select>
          </div>
        </Field>
        <Field label="Hours a week" htmlFor="hs-hours">
          <NumberInput id="hs-hours" value={hours} onChange={setHours} />
        </Field>
        <Field label="Days a week" htmlFor="hs-days">
          <NumberInput id="hs-days" value={days} onChange={setDays} />
        </Field>
        <Field label="Paid weeks a year" htmlFor="hs-weeks" hint="52 if holidays are paid.">
          <NumberInput id="hs-weeks" value={weeks} onChange={setWeeks} />
        </Field>
      </div>
      <div className="calc-results" aria-live="polite">
        <ResultCard primary label="A year, before tax" value={m(perYear)} />
        <div className="result-grid">
          <ResultCard label="A month" value={m(perYear / 12)} />
          <ResultCard label="A week" value={m(perYear / weeksAYear)} />
          <ResultCard label="A day" value={m(perYear / weeksAYear / daysAWeek)} />
          <ResultCard label="An hour" value={m(perYear / weeksAYear / hoursAWeek)} />
        </div>
      </div>
    </div>
  );
}
