"use client";

import { useToday } from "@/components/use-today";
import { daysBetween, parseDate, weekday } from "@/lib/dates";
import { longDate } from "@/lib/format";

/** Days to the first of `dates` that is today or later, by the visitor's own calendar. */
export function Countdown({ name, dates, serverDate }: { name: string; dates: string[]; serverDate: string }) {
  const todayIso = useToday(serverDate);
  const target = dates.find((d) => d >= todayIso) ?? dates[dates.length - 1];
  const days = daysBetween(parseDate(todayIso), parseDate(target));

  return (
    <div className="countdown" aria-live="polite">
      <span className="countdown-number">{days}</span>
      <span className="countdown-label">
        {days === 0 ? `It's ${name} today` : `${days === 1 ? "day" : "days"} until ${name}`}
      </span>
      <span className="countdown-date">
        {weekday(parseDate(target))}, {longDate(target)}
      </span>
    </div>
  );
}
