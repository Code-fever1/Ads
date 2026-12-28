/** UK full-time pay by occupation from data/uk-occupations.json (ONS ASHE; refresh with scripts/update-uk-salaries.py). */
import data from "@/data/uk-occupations.json";

export type UkOccupation = {
  slug: string;
  soc: string;
  name: string;
  p10: number | null;
  p25: number | null;
  median: number;
  p75: number | null;
  p90: number | null;
};

export const ukOccupations = (data.occupations as UkOccupation[]).slice().sort((a, b) => b.median - a.median);
export const ukOccupationsCheckedOn = data.checkedOn;
export const ukOccupationsYear = data.year;
export const ukOccupationsRelease = data.release;

export const ukOccupationSource = {
  label: `Office for National Statistics, Annual Survey of Hours and Earnings, table 14, ${data.year} ${data.release} (Open Government Licence)`,
  url: "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/datasets/occupation4digitsoc2010ashetable14",
};
