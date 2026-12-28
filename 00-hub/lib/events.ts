/** The dates people count down to. Each one is worked out by rule, so no list needs updating. */
import { addDays, easterSunday, nthWeekday, utc } from "@/lib/dates";

export type CountdownEvent = {
  slug: string;
  name: string;
  where: string;
  /** How the date is decided. */
  rule: string;
  date: (year: number) => Date;
};

const thanksgiving = (year: number) => nthWeekday(year, 11, 4, 4);

export const events: CountdownEvent[] = [
  { slug: "christmas", name: "Christmas", where: "Worldwide", rule: "Christmas Day is always 25 December.", date: (y) => utc(y, 12, 25) },
  { slug: "new-year", name: "New Year", where: "Worldwide", rule: "New Year's Day is always 1 January.", date: (y) => utc(y, 1, 1) },
  { slug: "valentines-day", name: "Valentine's Day", where: "Worldwide", rule: "Valentine's Day is always 14 February.", date: (y) => utc(y, 2, 14) },
  { slug: "st-patricks-day", name: "St Patrick's Day", where: "Ireland and worldwide", rule: "St Patrick's Day is always 17 March.", date: (y) => utc(y, 3, 17) },
  { slug: "easter", name: "Easter", where: "Worldwide", rule: "Western Easter Sunday is the first Sunday after the first ecclesiastical full moon on or after 21 March, so it falls between 22 March and 25 April.", date: easterSunday },
  { slug: "mothering-sunday", name: "Mother's Day (UK)", where: "United Kingdom and Ireland", rule: "Mothering Sunday is the fourth Sunday of Lent, three weeks before Easter.", date: (y) => addDays(easterSunday(y), -21) },
  { slug: "anzac-day", name: "Anzac Day", where: "Australia and New Zealand", rule: "Anzac Day is always 25 April. When it falls on a weekend, some states add a weekday holiday.", date: (y) => utc(y, 4, 25) },
  { slug: "mothers-day", name: "Mother's Day", where: "US, Canada and Australia", rule: "Mother's Day in the US, Canada and Australia is the second Sunday of May.", date: (y) => nthWeekday(y, 5, 0, 2) },
  { slug: "fathers-day", name: "Father's Day", where: "US, UK and Canada", rule: "Father's Day in the US, UK and Canada is the third Sunday of June.", date: (y) => nthWeekday(y, 6, 0, 3) },
  { slug: "canada-day", name: "Canada Day", where: "Canada", rule: "Canada Day is 1 July. When that is a Sunday, the holiday moves to 2 July.", date: (y) => utc(y, 7, 1) },
  { slug: "4th-of-july", name: "the 4th of July", where: "United States", rule: "US Independence Day is always 4 July.", date: (y) => utc(y, 7, 4) },
  { slug: "fathers-day-australia", name: "Father's Day (Australia)", where: "Australia and New Zealand", rule: "Father's Day in Australia and New Zealand is the first Sunday of September.", date: (y) => nthWeekday(y, 9, 0, 1) },
  { slug: "canadian-thanksgiving", name: "Thanksgiving (Canada)", where: "Canada", rule: "Canadian Thanksgiving is the second Monday of October.", date: (y) => nthWeekday(y, 10, 1, 2) },
  { slug: "halloween", name: "Halloween", where: "Worldwide", rule: "Halloween is always 31 October.", date: (y) => utc(y, 10, 31) },
  { slug: "bonfire-night", name: "Bonfire Night", where: "United Kingdom", rule: "Bonfire Night, or Guy Fawkes Night, is 5 November.", date: (y) => utc(y, 11, 5) },
  { slug: "thanksgiving", name: "Thanksgiving", where: "United States", rule: "US Thanksgiving is the fourth Thursday of November.", date: thanksgiving },
  { slug: "black-friday", name: "Black Friday", where: "US, UK, Canada and Australia", rule: "Black Friday is the day after US Thanksgiving.", date: (y) => addDays(thanksgiving(y), 1) },
];

/** The next time an event happens, today included. */
export function nextDate(event: CountdownEvent, today: Date): Date {
  const thisYear = event.date(today.getUTCFullYear());
  return thisYear >= today ? thisYear : event.date(today.getUTCFullYear() + 1);
}

export function today(): Date {
  const now = new Date();
  return utc(now.getUTCFullYear(), now.getUTCMonth() + 1, now.getUTCDate());
}
