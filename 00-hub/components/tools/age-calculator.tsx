"use client";

import { useState } from "react";
import { useToday } from "@/components/use-today";
import { calendarDiff, daysBetween, parseDate, utc, weekday } from "@/lib/dates";
import { num } from "@/lib/format";
import { Field, ResultCard, useTrackUse } from "./shared";

export function AgeCalculator({ serverDate }: { serverDate: string }) {
  const todayIso = useToday(serverDate);
  const [born, setBorn] = useState("");
  const [at, setAt] = useState("");

  const birth = parseDate(born);
  const when = parseDate(at || todayIso);
  const valid = born !== "" && !Number.isNaN(birth.getTime()) && !Number.isNaN(when.getTime()) && birth <= when;
  useTrackUse("age-calculator", valid);

  let result = null;
  if (valid) {
    const age = calendarDiff(birth, when);
    // Date.UTC rolls 29 February over to 1 March in other years.
    const birthdayIn = (year: number) => utc(year, birth.getUTCMonth() + 1, birth.getUTCDate());
    const thisYear = birthdayIn(when.getUTCFullYear());
    const next = thisYear >= when ? thisYear : birthdayIn(when.getUTCFullYear() + 1);
    const days = daysBetween(birth, when);
    result = { age, next, days };
  }

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Date of birth" htmlFor="age-born">
          <input id="age-born" type="date" value={born} max={todayIso} onChange={(e) => setBorn(e.target.value)} />
        </Field>
        <Field label="Age on" htmlFor="age-at" hint="Today unless you change it.">
          <input id="age-at" type="date" value={at || todayIso} onChange={(e) => setAt(e.target.value)} />
        </Field>
      </div>
      <div className="calc-results" aria-live="polite">
        {!result ? (
          <p className="status">Enter a date of birth to see the age.</p>
        ) : (
          <>
            <ResultCard
              primary
              label="Age"
              value={`${result.age.years} years`}
              sub={`${result.age.months} months and ${result.age.days} days`}
            />
            <div className="result-grid">
              <ResultCard label="Born on a" value={weekday(birth)} />
              <ResultCard label="Days old" value={num(result.days, 0)} />
              <ResultCard label="Weeks old" value={num(Math.floor(result.days / 7), 0)} />
              <ResultCard
                label="Next birthday"
                value={`${daysBetween(when, result.next)} days`}
                sub={weekday(result.next)}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
