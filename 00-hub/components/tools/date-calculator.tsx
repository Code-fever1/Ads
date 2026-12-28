"use client";

import { useState } from "react";
import { useToday } from "@/components/use-today";
import { addDays, addMonths, calendarDiff, daysBetween, isoDate, parseDate, weekday, workdaysBetween } from "@/lib/dates";
import { longDate, num } from "@/lib/format";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

export function DateCalculator({ serverDate }: { serverDate: string }) {
  const todayIso = useToday(serverDate);
  const [mode, setMode] = useState<"between" | "add">("between");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [includeEnd, setIncludeEnd] = useState(false);
  const [amount, setAmount] = useState("90");
  const [unit, setUnit] = useState("days");
  const [direction, setDirection] = useState("1");

  // Untouched fields follow the visitor's own date.
  const startIso = start || todayIso;
  const endIso = end || isoDate(addDays(parseDate(todayIso), 30));
  const a = parseDate(startIso);
  const b = parseDate(endIso);
  const valid = !Number.isNaN(a.getTime()) && !Number.isNaN(b.getTime());
  useTrackUse("date-calculator", valid);

  const [from, to] = a <= b ? [a, b] : [b, a];
  const total = valid ? daysBetween(from, to) + (includeEnd ? 1 : 0) : 0;
  const diff = valid ? calendarDiff(from, includeEnd ? addDays(to, 1) : to) : { years: 0, months: 0, days: 0 };
  const working = valid ? workdaysBetween(includeEnd ? addDays(from, -1) : from, to) : 0;

  const steps = Math.round(n(amount)) * Number(direction);
  const result = !valid
    ? a
    : unit === "days"
      ? addDays(a, steps)
      : unit === "weeks"
        ? addDays(a, steps * 7)
        : addMonths(a, unit === "months" ? steps : steps * 12);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <div className="segmented" role="radiogroup" aria-label="What to calculate">
          <button type="button" role="radio" aria-checked={mode === "between"} className={mode === "between" ? "on" : ""} onClick={() => setMode("between")}>
            Days between dates
          </button>
          <button type="button" role="radio" aria-checked={mode === "add"} className={mode === "add" ? "on" : ""} onClick={() => setMode("add")}>
            Add or subtract
          </button>
        </div>
        <Field label="Start date" htmlFor="dc-start">
          <input id="dc-start" type="date" value={startIso} onChange={(e) => setStart(e.target.value)} />
        </Field>
        {mode === "between" ? (
          <>
            <Field label="End date" htmlFor="dc-end">
              <input id="dc-end" type="date" value={endIso} onChange={(e) => setEnd(e.target.value)} />
            </Field>
            <label className="check">
              <input type="checkbox" checked={includeEnd} onChange={(e) => setIncludeEnd(e.target.checked)} /> Count the
              end date too
            </label>
          </>
        ) : (
          <Field label="Change by" htmlFor="dc-amount">
            <div className="inline">
              <select aria-label="Add or subtract" value={direction} onChange={(e) => setDirection(e.target.value)}>
                <option value="1">Add</option>
                <option value="-1">Subtract</option>
              </select>
              <NumberInput id="dc-amount" value={amount} onChange={setAmount} />
              <select aria-label="Unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
                <option value="days">days</option>
                <option value="weeks">weeks</option>
                <option value="months">months</option>
                <option value="years">years</option>
              </select>
            </div>
          </Field>
        )}
      </div>

      <div className="calc-results" aria-live="polite">
        {!valid ? (
          <p className="status">Enter both dates.</p>
        ) : mode === "between" ? (
          <>
            <ResultCard primary label="Days between" value={num(total, 0)} sub={`${Math.floor(total / 7)} weeks and ${total % 7} days`} />
            <div className="result-grid">
              <ResultCard label="Years, months, days" value={`${diff.years}y ${diff.months}m ${diff.days}d`} />
              <ResultCard label="Weekdays (Mon–Fri)" value={num(working, 0)} sub="Public holidays not removed" />
            </div>
          </>
        ) : (
          <ResultCard primary label="Result" value={longDate(isoDate(result))} sub={weekday(result)} />
        )}
      </div>
    </div>
  );
}
