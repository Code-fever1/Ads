import type { BoardJob } from "@/lib/types";

const fullDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Dates are fixed to UTC so server and browser print the same day. */
function format(iso: string, formatter: Intl.DateTimeFormat) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso.slice(0, 10) : formatter.format(date);
}

/** "27 Dec", for tables and lists. */
export const shortDate = (iso: string) => format(iso, dayMonth);

/** "27 Dec 2026", for the job page. */
export const longDate = (iso: string) => format(iso, fullDay);

export function whereLabel(job: Pick<BoardJob, "remote" | "location">) {
  const place = job.location?.trim();
  if (!job.remote) return place || "On-site";
  if (!place || place.toLowerCase() === "remote") return "Remote";
  return `Remote · ${place}`;
}
