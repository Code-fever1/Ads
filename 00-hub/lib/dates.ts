/** Calendar arithmetic. Every date is a UTC midnight, so time zones and daylight saving cannot shift a day. */

export const DAY = 86_400_000;

export const utc = (year: number, month: number, day: number) => new Date(Date.UTC(year, month - 1, day));
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export const parseDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const addDays = (date: Date, days: number) => new Date(date.getTime() + days * DAY);
export const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / DAY);

const weekdayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" });
export const weekday = (date: Date) => weekdayFormat.format(date);

/** Monday to Friday days after `from`, up to and including `to`. Public holidays are not removed. */
export function workdaysBetween(from: Date, to: Date): number {
  const total = daysBetween(from, to);
  if (total <= 0) return 0;
  let count = Math.floor(total / 7) * 5;
  for (let i = 1; i <= total % 7; i += 1) {
    const day = addDays(from, i).getUTCDay();
    if (day !== 0 && day !== 6) count += 1;
  }
  return count;
}

/** The nth given weekday (0 = Sunday) of a month, e.g. the 4th Thursday of November. */
export function nthWeekday(year: number, month: number, day: number, n: number): Date {
  const first = utc(year, month, 1);
  const offset = (day - first.getUTCDay() + 7) % 7;
  return utc(year, month, 1 + offset + (n - 1) * 7);
}

/** Western (Gregorian) Easter Sunday, by the anonymous computus. */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(year, month, day);
}

/** ISO 8601 week: weeks start on Monday and week 1 holds the year's first Thursday. */
export function isoWeek(date: Date): { year: number; week: number } {
  const thursday = addDays(date, 3 - ((date.getUTCDay() + 6) % 7));
  const year = thursday.getUTCFullYear();
  return { year, week: Math.floor(daysBetween(utc(year, 1, 1), thursday) / 7) + 1 };
}

/** Full years, months and days from one date to a later one. */
export function calendarDiff(from: Date, to: Date) {
  let months = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + to.getUTCMonth() - from.getUTCMonth();
  if (addMonths(from, months) > to) months -= 1;
  return { years: Math.floor(months / 12), months: months % 12, days: daysBetween(addMonths(from, months), to) };
}

/** Adds calendar months, holding the day at the month's end (31 January + 1 month = 28 February). */
export function addMonths(date: Date, months: number): Date {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + months;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(date.getUTCDate(), last)));
}
