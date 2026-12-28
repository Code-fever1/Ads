/** Calculators other sites may embed, at /embed/<slug>. */
export const widgets: { slug: string; height: number }[] = [
  { slug: "uk-take-home-pay-calculator", height: 1040 },
  { slug: "us-paycheck-calculator", height: 1250 },
  { slug: "canada-pay-calculator", height: 950 },
  { slug: "australia-pay-calculator", height: 800 },
  { slug: "mortgage-calculator", height: 1170 },
  { slug: "loan-calculator", height: 860 },
  { slug: "stamp-duty-calculator", height: 760 },
  { slug: "percentage-calculator", height: 530 },
  { slug: "date-calculator", height: 690 },
];

/**
 * The code a site owner pastes. The credit is a plain branded link marked
 * nofollow: Google treats followed widget links as link spam.
 */
export function embedCode(slug: string, name: string, height: number) {
  return `<iframe src="https://toolfolio.page/embed/${slug}" title="${name}" width="100%" height="${height}" style="border:0;max-width:600px" loading="lazy"></iframe>
<p><a href="https://toolfolio.page/tools/${slug}" rel="nofollow">${name} by Toolfolio</a></p>`;
}
