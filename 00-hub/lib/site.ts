export const SITE_URL = "https://toolfolio.page";

/**
 * Public contact for the privacy page and AdSense review.
 * Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. The fallback matches Kiln's contact page.
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@toolfolio.page";

/**
 * Ad slots render nothing until this is "true". The AdSense site tag in
 * app/layout.tsx stays for site verification, but no slot exists and Auto ads
 * stay off in the AdSense console (see SEO_RECORD.md).
 */
export const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED === "true";

export const ADSENSE_CLIENT = "ca-pub-5974580626732926";

export function absUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
