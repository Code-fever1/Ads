/**
 * The amounts that get their own page under /salary. A short list on purpose: the
 * pages differ only by the amount, so add one only once Google has indexed these
 * and they earn impressions. next.config.ts redirects the amounts removed on
 * 1 January 2027; take an amount out of that list before adding it back here.
 */
const thousands = (list: number[]) => list.map((n) => n * 1000);

export const ukSalaries = thousands([25, 30, 35, 40, 50, 60, 70, 100]);
export const ukHourly = [13, 15, 20];

export const usSalaries = thousands([40, 50, 60, 75, 80, 100, 120, 150]);
export const usHourly = [15, 20, 25];

export const auSalaries = thousands([60, 70, 80, 90, 100, 120, 150, 180]);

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
