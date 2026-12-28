import { addDays, isoDate, parseDate } from "@/lib/dates";
import { calendarFiles, calendarHolidays, countries, filesFor, holidayYears, type CountryKey } from "@/lib/holidays";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(countries) as CountryKey[]).flatMap((country) =>
    holidayYears.flatMap((year) => filesFor(country).map((file) => ({ country, year, file }))),
  );
}

const compact = (iso: string) => iso.replaceAll("-", "");

export async function GET(_request: Request, { params }: { params: Promise<{ country: string; year: string; file: string }> }) {
  const { country, year, file } = await params;
  const key = country as CountryKey;
  const events = calendarHolidays(key, year, calendarFiles[file].region).flatMap((holiday, i) => [
    "BEGIN:VEVENT",
    `UID:${country}-${holiday.date}-${i}@toolfolio.page`,
    `DTSTAMP:${compact(holiday.date)}T000000Z`,
    `DTSTART;VALUE=DATE:${compact(holiday.date)}`,
    `DTEND;VALUE=DATE:${compact(isoDate(addDays(parseDate(holiday.date), 1)))}`,
    `SUMMARY:${holiday.name.replace(/[,;\\]/g, (c) => `\\${c}`)}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
  ]);
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Toolfolio//Holidays//EN",
    "CALSCALE:GREGORIAN",
    ...events,
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${country}-holidays-${year}.ics"`,
    },
  });
}
