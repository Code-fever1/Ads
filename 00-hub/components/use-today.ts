"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function localToday() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * The visitor's own date as YYYY-MM-DD. `serverDate` is what the page was built
 * with, used until the browser takes over so the two renders match.
 */
export function useToday(serverDate: string) {
  return useSyncExternalStore(subscribe, localToday, () => serverDate);
}
