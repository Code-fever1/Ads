"use client";

import { useSyncExternalStore } from "react";
import { formatDate, isStaleDate } from "@/lib/format";

const subscribe = () => () => {};

/**
 * Older than 45 days on the visitor's own date, so a page built weeks ago still
 * warns. `referenceNowMs` is the date the server rendered with, used until the
 * browser takes over so the two match.
 */
function useIsStale(date: string, referenceNowMs: number) {
  return useSyncExternalStore(
    subscribe,
    () => isStaleDate(date, 45, Date.now()),
    () => isStaleDate(date, 45, referenceNowMs),
  );
}

export function StalePill({ date, referenceNowMs }: { date: string; referenceNowMs: number }) {
  if (!useIsStale(date, referenceNowMs)) return null;
  return (
    <span className="stale-pill" title={`Last checked ${formatDate(date)} — re-check before paying`}>
      Check price
    </span>
  );
}

export function VerifiedDate({
  date,
  variant = "inline",
  referenceNowMs,
}: {
  date: string;
  variant?: "inline" | "banner";
  referenceNowMs: number;
}) {
  const formatted = formatDate(date);
  const stale = useIsStale(date, referenceNowMs);

  if (variant === "banner") {
    return (
      <div className={stale ? "verified-banner verified-banner-stale" : "verified-banner"}>
        <p className="verified-line">
          Prices verified on <time dateTime={date}>{formatted}</time>
        </p>
        {stale ? (
          <p className="stale-warning" role="note">
            Price last checked <time dateTime={date}>{formatted}</time> — re-check on the official
            site before paying.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <span className="verified-inline">
      <time dateTime={date}>{formatted}</time>
      <StalePill date={date} referenceNowMs={referenceNowMs} />
    </span>
  );
}
