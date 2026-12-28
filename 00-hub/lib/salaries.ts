/**
 * The amounts that get their own page under /salary. A fixed list on purpose:
 * add amounts only once Google has indexed these and they earn impressions
 * (see the growth plan). Anything else returns 404.
 */
const thousands = (list: number[]) => list.map((n) => n * 1000);

export const ukSalaries = thousands([
  20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 42, 44, 45, 47, 48, 50, 52, 55, 58, 60,
  65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 125, 130, 150, 200,
]);
export const ukHourly = [12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 25, 30];

export const usSalaries = thousands([
  30, 35, 40, 45, 50, 52, 55, 58, 60, 62, 65, 68, 70, 72, 75, 78, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 140,
  150, 160, 175, 180, 200, 250, 300,
]);
export const usHourly = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 32, 35, 38, 40, 45, 50];

export const auSalaries = thousands([
  45, 48, 50, 52, 55, 58, 60, 62, 65, 68, 70, 72, 75, 78, 80, 85, 88, 90, 95, 100, 110, 120, 130, 140, 150, 160, 180, 200,
  250,
]);

/** Paid hours a year used to turn an hourly rate into a salary. */
export const HOURS_A_YEAR = { uk: 37.5 * 52, us: 40 * 52, au: 38 * 52 };

export const salarySlug = (amount: number) => `${amount}-after-tax`;
export const hourlySlug = (rate: number) => `${rate}-an-hour`;

export type SalaryQuery = { kind: "salary" | "hourly"; value: number; gross: number };

export function parseSalarySlug(country: "uk" | "us" | "au", slug: string): SalaryQuery | null {
  const salaries = { uk: ukSalaries, us: usSalaries, au: auSalaries }[country];
  const hourly: number[] = { uk: ukHourly, us: usHourly, au: [] }[country];
  const salary = salaries.find((s) => salarySlug(s) === slug);
  if (salary) return { kind: "salary", value: salary, gross: salary };
  const rate = hourly.find((r) => hourlySlug(r) === slug);
  if (rate) return { kind: "hourly", value: rate, gross: rate * HOURS_A_YEAR[country] };
  return null;
}

/** The nearest listed amounts around this one, for "compare nearby" links. */
export function neighbours(list: number[], value: number, each = 3): number[] {
  const i = list.indexOf(value);
  return list.slice(Math.max(i - each, 0), i + each + 1);
}
