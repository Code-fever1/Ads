/** Public holidays from data/holidays.json (refresh with scripts/update-holidays.mjs). */
import data from "@/data/holidays.json";

export type Holiday = { date: string; name: string; regions: string[] | null };

export const countries = {
  uk: {
    name: "UK",
    heading: "UK bank holidays",
    everywhere: "All of the UK",
    source: { label: "GOV.UK: UK bank holidays", url: "https://www.gov.uk/bank-holidays" },
    note: "England and Wales, Scotland and Northern Ireland have different days.",
    regionNames: {} as Record<string, string>,
  },
  us: {
    name: "US",
    heading: "US federal holidays",
    everywhere: "Nationwide",
    source: { label: "Nager.Date public holiday data", url: "https://date.nager.at" },
    note: "These are federal holidays. Private employers and states can differ.",
    regionNames: {} as Record<string, string>,
  },
  canada: {
    name: "Canada",
    heading: "Canada public holidays",
    everywhere: "Nationwide",
    source: { label: "Nager.Date public holiday data", url: "https://date.nager.at" },
    note: "Statutory holidays vary by province and employer, so check your province's rules.",
    regionNames: {
      AB: "Alberta",
      BC: "British Columbia",
      MB: "Manitoba",
      NB: "New Brunswick",
      NL: "Newfoundland and Labrador",
      NS: "Nova Scotia",
      NT: "Northwest Territories",
      NU: "Nunavut",
      ON: "Ontario",
      PE: "Prince Edward Island",
      QC: "Quebec",
      SK: "Saskatchewan",
      YT: "Yukon",
    } as Record<string, string>,
  },
  australia: {
    name: "Australia",
    heading: "Australia public holidays",
    everywhere: "Nationwide",
    source: { label: "Nager.Date public holiday data", url: "https://date.nager.at" },
    note: "Each state and territory sets its own list, and some days are part-day or regional.",
    regionNames: {
      ACT: "ACT",
      NSW: "New South Wales",
      NT: "Northern Territory",
      QLD: "Queensland",
      SA: "South Australia",
      TAS: "Tasmania",
      VIC: "Victoria",
      WA: "Western Australia",
    } as Record<string, string>,
  },
};

export type CountryKey = keyof typeof countries;

const byCountry = data.countries as Record<CountryKey, Record<string, Holiday[]>>;

/** Years with a page: this year and later. Past years drop off at the next data refresh. */
export const holidayYears = Object.keys(byCountry.uk).filter((y) => y >= data.checkedOn.slice(0, 4));
export const holidaysCheckedOn = data.checkedOn;

export function holidaysFor(country: CountryKey, year: string): Holiday[] {
  return byCountry[country][year] ?? [];
}

export function whereLabel(country: CountryKey, holiday: Holiday): string {
  const info = countries[country];
  if (!holiday.regions || (country === "uk" && holiday.regions.length === 3)) return info.everywhere;
  return holiday.regions.map((r) => info.regionNames[r] ?? r).join(", ");
}

/** The days a calendar file holds: nationwide ones, or one UK region's. */
export function calendarHolidays(country: CountryKey, year: string, region?: string): Holiday[] {
  const list = holidaysFor(country, year);
  if (country === "uk") return list.filter((h) => h.regions?.includes(region ?? "England and Wales"));
  return list.filter((h) => h.regions === null);
}

export const calendarFiles: Record<string, { region?: string; label: string }> = {
  "calendar.ics": { label: "Add to calendar" },
  "scotland.ics": { region: "Scotland", label: "Scotland calendar" },
  "northern-ireland.ics": { region: "Northern Ireland", label: "Northern Ireland calendar" },
};

export const filesFor = (country: CountryKey) => (country === "uk" ? Object.keys(calendarFiles) : ["calendar.ics"]);
