import { pages } from "@/data/pages";

export const site = {
  name: "Lotbook",
  domain: "lottery.toolfolio.page",
  tagline: "Lottery and betting. Not live.",
  updated: "2026-12-09",
  description:
    "Lotbook is a Toolfolio reference for lottery, sports betting, odds, jackpots, and related wagering terms. It is not a bookmaker or a lottery operator. Legal approvals are still open, so no tickets or wagers are offered.",
};

export const statusLine =
  "Still finding approvals under the legal rules for lottery and betting. This site will be live only after those approvals exist. No tickets, no wagers, no accounts.";

export function absUrl(path: string) {
  return `https://${site.domain}${path}`;
}

export function allIndexablePaths() {
  return ["/", ...pages.map((page) => `/${page.slug}`)];
}
