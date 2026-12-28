"use client";

import { useToday } from "@/components/use-today";
import { isoWeek, parseDate, weekday } from "@/lib/dates";
import { longDate } from "@/lib/format";

export function WeekNumber({ serverDate }: { serverDate: string }) {
  const todayIso = useToday(serverDate);
  const date = parseDate(todayIso);
  const { year, week } = isoWeek(date);

  return (
    <div className="countdown" aria-live="polite">
      <span className="countdown-number">{week}</span>
      <span className="countdown-label">week of {year}</span>
      <span className="countdown-date">
        {weekday(date)}, {longDate(todayIso)}
      </span>
    </div>
  );
}
