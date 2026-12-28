export const SITE_URL = "https://toolfolio.page";

/**
 * Public contact for the privacy page and AdSense review.
 * Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. The fallback matches Kiln's contact page.
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "toolfolio.manlike236@aleeas.com";

/**
 * Leave empty until a new AdSense publisher account is ready: the previous one
 * was terminated, so no script or slot renders without this (see SEO_RECORD.md).
 */
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "";

/** Manual ad slots also need NEXT_PUBLIC_ADS_ENABLED=true. */
export const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED === "true" && ADSENSE_CLIENT_ID !== "";

export function absUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
