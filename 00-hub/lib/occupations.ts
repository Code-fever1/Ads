/** US pay by occupation from data/us-occupations.json (BLS OEWS; refresh with scripts/update-salaries.mjs). */
import data from "@/data/us-occupations.json";

export type Occupation = {
  slug: string;
  soc: string;
  name: string;
  year: number | null;
  p10: number | null;
  p25: number | null;
  median: number | null;
  p75: number | null;
  p90: number | null;
};

export const occupations = (data.occupations as Occupation[]).slice().sort((a, b) => (b.median ?? 0) - (a.median ?? 0));
export const occupationsCheckedOn = data.checkedOn;
/** The year of the estimates (BLS publishes May figures). */
export const occupationsYear = Math.max(...occupations.map((o) => o.year ?? 0));

export const occupationSource = {
  label: `US Bureau of Labor Statistics, Occupational Employment and Wage Statistics, May ${occupationsYear}`,
  url: "https://www.bls.gov/oes/",
};
