/**
 * Network AdSense publisher ID (e.g. "ca-pub-XXXXXXXXXXXXXXXX").
 * Intentionally blank while awaiting a new AdSense account; when empty,
 * no AdSense script is rendered in the document head.
 */
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "";

/** Rolepaper is served under toolfolio.page/jobs. next.config.ts sets the same basePath. */
export const BASE_PATH = "/jobs";

export const site = {
  name: "Rolepaper",
  url: `https://toolfolio.page${BASE_PATH}`,
  description:
    "Live software and machine-learning jobs from public APIs. Electrical and embedded titles appear when the feeds list them. Rolepaper is not the employer — apply on the original posting.",
};

export function absUrl(path: string) {
  return `${site.url}${path === "/" ? "" : path}`;
}
