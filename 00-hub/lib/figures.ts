/**
 * Official figures used by the calculators. Each set records where it came
 * from, when it was last checked, and when it is due to change. Pages show
 * "checked" dates, and once `reviewBy` passes they show a notice that new
 * figures are pending, so a page never silently goes out of date.
 *
 * To update: change the numbers, the `checkedOn` date and `reviewBy`, then
 * bump `updated` for the tool in lib/tools.ts. See TOOLS.md.
 */

export type Source = { label: string; url: string };

export type FigureSet = {
  label: string;
  checkedOn: string; // YYYY-MM-DD
  // YYYY-MM-DD, the date these figures are next expected to change. Left out for a
  // tax year whose successor is already here: its figures are final, not stale.
  reviewBy?: string;
  sources: Source[];
};

export type Band = { upTo: number; rate: number }; // upTo is cumulative taxable income; Infinity for the top band

export function isPastReview(set: FigureSet, today = new Date()): boolean {
  return set.reviewBy !== undefined && today.toISOString().slice(0, 10) > set.reviewBy;
}

/** Progressive tax on taxable income across cumulative bands. */
export function bandTax(taxable: number, bands: Band[]): number {
  let tax = 0;
  let floor = 0;
  for (const band of bands) {
    if (taxable <= floor) break;
    const slice = Math.min(taxable, band.upTo) - floor;
    tax += slice * band.rate;
    floor = band.upTo;
  }
  return tax;
}

// ---------------------------------------------------------------- UK 2026/27

export const uk2026 = {
  /** Shown in page titles. */
  year: "2026/27",
  meta: {
    label: "UK tax year 2026/27 (6 April 2026 to 5 April 2027)",
    checkedOn: "2026-12-27",
    reviewBy: "2027-04-05",
    sources: [
      { label: "GOV.UK: Rates and thresholds for employers 2026 to 2027", url: "https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027" },
      { label: "GOV.UK: Income Tax rates and Personal Allowances", url: "https://www.gov.uk/income-tax-rates" },
    ],
  } satisfies FigureSet,
  personalAllowance: 12570,
  /** Personal Allowance falls by £1 for every £2 of adjusted net income over this. */
  taperStart: 100000,
  // Bands on taxable income (after the Personal Allowance).
  rUK: [
    { upTo: 37700, rate: 0.2 },
    { upTo: 125140, rate: 0.4 },
    { upTo: Infinity, rate: 0.45 },
  ] as Band[],
  scotland: [
    { upTo: 3967, rate: 0.19 },
    { upTo: 16956, rate: 0.2 },
    { upTo: 31092, rate: 0.21 },
    { upTo: 62430, rate: 0.42 },
    { upTo: 125140, rate: 0.45 },
    { upTo: Infinity, rate: 0.48 },
  ] as Band[],
  ni: { primaryThreshold: 12570, upperEarningsLimit: 50270, mainRate: 0.08, upperRate: 0.02 },
  studentLoans: {
    none: null,
    plan1: { threshold: 26900, rate: 0.09, label: "Plan 1" },
    plan2: { threshold: 29385, rate: 0.09, label: "Plan 2" },
    plan4: { threshold: 33795, rate: 0.09, label: "Plan 4 (Scotland)" },
    plan5: { threshold: 25000, rate: 0.09, label: "Plan 5" },
  },
  postgrad: { threshold: 21000, rate: 0.06 },
};

// ---------------------------------------------------------------- US 2026 and 2027

export type FilingStatus = "single" | "married" | "head";

export type UsYear = {
  year: number;
  meta: FigureSet;
  standardDeduction: Record<FilingStatus, number>;
  brackets: Record<FilingStatus, Band[]>;
  socialSecurityWageBase: number;
};

const usSharedSources: Source[] = [
  { label: "SSA: Contribution and benefit base", url: "https://www.ssa.gov/oact/COLA/cbb.html" },
];

export const usYears: UsYear[] = [
  {
    year: 2026,
    meta: {
      label: "US federal tax year 2026",
      checkedOn: "2026-12-27",
      sources: [
        { label: "IRS: Tax inflation adjustments for tax year 2026", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" },
        { label: "Tax Foundation: 2026 tax brackets (head of household)", url: "https://taxfoundation.org/data/all/federal/2026-tax-brackets/" },
        ...usSharedSources,
      ],
    },
    standardDeduction: { single: 16100, married: 32200, head: 24150 },
    brackets: {
      single: [
        { upTo: 12400, rate: 0.1 },
        { upTo: 50400, rate: 0.12 },
        { upTo: 105700, rate: 0.22 },
        { upTo: 201775, rate: 0.24 },
        { upTo: 256225, rate: 0.32 },
        { upTo: 640600, rate: 0.35 },
        { upTo: Infinity, rate: 0.37 },
      ],
      married: [
        { upTo: 24800, rate: 0.1 },
        { upTo: 100800, rate: 0.12 },
        { upTo: 211400, rate: 0.22 },
        { upTo: 403550, rate: 0.24 },
        { upTo: 512450, rate: 0.32 },
        { upTo: 768700, rate: 0.35 },
        { upTo: Infinity, rate: 0.37 },
      ],
      head: [
        { upTo: 17700, rate: 0.1 },
        { upTo: 67450, rate: 0.12 },
        { upTo: 105700, rate: 0.22 },
        { upTo: 201750, rate: 0.24 },
        { upTo: 256200, rate: 0.32 },
        { upTo: 640600, rate: 0.35 },
        { upTo: Infinity, rate: 0.37 },
      ],
    },
    socialSecurityWageBase: 184500,
  },
  {
    year: 2027,
    meta: {
      label: "US federal tax year 2027",
      checkedOn: "2026-12-27",
      reviewBy: "2027-12-31",
      sources: [
        { label: "IRS: Tax inflation adjustments for tax year 2027", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts" },
        { label: "Tax Foundation: 2027 tax brackets (head of household)", url: "https://taxfoundation.org/data/all/federal/2027-tax-brackets/" },
        ...usSharedSources,
      ],
    },
    standardDeduction: { single: 16600, married: 33200, head: 24925 },
    brackets: {
      single: [
        { upTo: 12800, rate: 0.1 },
        { upTo: 52025, rate: 0.12 },
        { upTo: 109125, rate: 0.22 },
        { upTo: 208325, rate: 0.24 },
        { upTo: 264550, rate: 0.32 },
        { upTo: 661375, rate: 0.35 },
        { upTo: Infinity, rate: 0.37 },
      ],
      married: [
        { upTo: 25600, rate: 0.1 },
        { upTo: 104050, rate: 0.12 },
        { upTo: 218250, rate: 0.22 },
        { upTo: 416650, rate: 0.24 },
        { upTo: 529100, rate: 0.32 },
        { upTo: 793650, rate: 0.35 },
        { upTo: Infinity, rate: 0.37 },
      ],
      head: [
        { upTo: 18250, rate: 0.1 },
        { upTo: 69650, rate: 0.12 },
        { upTo: 109100, rate: 0.22 },
        { upTo: 208300, rate: 0.24 },
        { upTo: 264550, rate: 0.32 },
        { upTo: 661350, rate: 0.35 },
        { upTo: Infinity, rate: 0.37 },
      ],
    },
    socialSecurityWageBase: 192300,
  },
];

/** The tax year a paycheck dated today falls in, or the latest year we have. */
export function currentUsYear(today = new Date()): UsYear {
  const y = today.getUTCFullYear();
  return usYears.find((u) => u.year === y) ?? usYears[usYears.length - 1];
}

export const usFica = {
  socialSecurityRate: 0.062,
  medicareRate: 0.0145,
  additionalMedicareRate: 0.009,
  // Statutory thresholds, not indexed for inflation.
  additionalMedicareThreshold: { single: 200000, married: 250000, head: 200000 } as Record<FilingStatus, number>,
};

// ---------------------------------------------------------------- Australia 2026–27

export const au2026 = {
  /** Shown in page titles. */
  year: "2026–27",
  meta: {
    label: "Australian income year 2026–27 (1 July 2026 to 30 June 2027)",
    checkedOn: "2026-12-27",
    reviewBy: "2027-06-30",
    sources: [
      { label: "ATO: Tax rates for Australian residents", url: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents" },
      { label: "ATO: Low income tax offset", url: "https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset" },
      { label: "ATO: Medicare levy reduction for low-income earners", url: "https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners" },
      { label: "ATO: The final SG rate increase (12% from 1 July 2025)", url: "https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july" },
    ],
  } satisfies FigureSet,
  brackets: [
    { upTo: 18200, rate: 0 },
    { upTo: 45000, rate: 0.15 },
    { upTo: 135000, rate: 0.3 },
    { upTo: 190000, rate: 0.37 },
    { upTo: Infinity, rate: 0.45 },
  ] as Band[],
  lito: { max: 700, firstStep: 37500, firstRate: 0.05, secondStep: 45000, secondBase: 325, secondRate: 0.015, cutOut: 66667 },
  medicare: {
    rate: 0.02,
    // Latest single thresholds the ATO has published (2025–26). The 2026–27
    // thresholds are usually announced in the May budget.
    lowerThreshold: 28011,
    upperThreshold: 35013,
    shadeRate: 0.1,
  },
  /** Superannuation guarantee rate, paid by the employer on top of salary. */
  superGuarantee: 0.12,
};

// ---------------------------------------------------------------- UAE gratuity

export const uaeGratuity = {
  meta: {
    label: "UAE private-sector end-of-service gratuity",
    checkedOn: "2026-12-27",
    reviewBy: "2027-12-31",
    sources: [
      { label: "Dubai.ae: End of service gratuity", url: "https://www.dubai.ae/living/jobs-employment/end-of-service-gratuity" },
      { label: "Gulf News: UAE gratuity calculation guide 2026", url: "https://gulfnews.com/living-in-uae/ask-us/uae-gratuity-calculation-guide-2026-1.500532178" },
    ],
  } satisfies FigureSet,
  daysPerYearFirstFive: 21,
  daysPerYearAfterFive: 30,
  daysInMonthForDailyWage: 30,
  capMonths: 24,
  minimumYears: 1,
};

// ---------------------------------------------------------------- VAT / GST

export type SalesTaxRate = { id: string; label: string; rate: number; group: string };

export const salesTax = {
  meta: {
    label: "VAT, GST and HST standard rates",
    checkedOn: "2026-12-27",
    reviewBy: "2027-04-01",
    sources: [
      { label: "GOV.UK: VAT rates", url: "https://www.gov.uk/vat-rates" },
      { label: "Canada.ca: GST/HST calculator and rates", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html" },
      { label: "IRAS: Prevailing GST rate of 9%", url: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/charging-gst-(output-tax)/when-to-charge-goods-and-services-tax-(gst)/prevailing-rate-of-9" },
      { label: "UAE Government portal: VAT", url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat" },
      { label: "ATO: Goods and services tax (GST)", url: "https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/business-activity-statements-bas/goods-and-services-tax-gst" },
    ],
  } satisfies FigureSet,
  rates: [
    { id: "uk-standard", label: "UK VAT, standard 20%", rate: 0.2, group: "United Kingdom" },
    { id: "uk-reduced", label: "UK VAT, reduced 5%", rate: 0.05, group: "United Kingdom" },
    { id: "ae", label: "UAE VAT 5%", rate: 0.05, group: "Middle East" },
    { id: "sg", label: "Singapore GST 9%", rate: 0.09, group: "Asia-Pacific" },
    { id: "au", label: "Australia GST 10%", rate: 0.1, group: "Asia-Pacific" },
    { id: "ca-gst", label: "Canada GST 5% (AB, NT, NU, YT)", rate: 0.05, group: "Canada" },
    { id: "ca-on", label: "Ontario HST 13%", rate: 0.13, group: "Canada" },
    { id: "ca-ns", label: "Nova Scotia HST 14%", rate: 0.14, group: "Canada" },
    { id: "ca-15", label: "HST 15% (NB, NL, PE)", rate: 0.15, group: "Canada" },
    { id: "ca-bc", label: "British Columbia GST 5% + PST 7%", rate: 0.12, group: "Canada" },
    { id: "ca-mb", label: "Manitoba GST 5% + RST 7%", rate: 0.12, group: "Canada" },
    { id: "ca-sk", label: "Saskatchewan GST 5% + PST 6%", rate: 0.11, group: "Canada" },
    { id: "ca-qc", label: "Quebec GST 5% + QST 9.975%", rate: 0.14975, group: "Canada" },
  ] as SalesTaxRate[],
};

// ---------------------------------------------------------------- Currency

export const AED_PER_USD = 3.6725; // UAE dirham peg set by the Central Bank of the UAE

// ------------------------------------------- Stamp Duty Land Tax (England and NI)

export const sdlt = {
  meta: {
    label: "Stamp Duty Land Tax, England and Northern Ireland (rates from 1 April 2025)",
    checkedOn: "2026-12-28",
    reviewBy: "2027-04-05",
    sources: [
      { label: "GOV.UK: Stamp Duty Land Tax, residential property rates", url: "https://www.gov.uk/stamp-duty-land-tax/residential-property-rates" },
      { label: "GOV.UK: Rates of SDLT for non-UK residents", url: "https://www.gov.uk/guidance/rates-of-stamp-duty-land-tax-for-non-uk-residents" },
    ],
  } satisfies FigureSet,
  standard: [
    { upTo: 125000, rate: 0 },
    { upTo: 250000, rate: 0.02 },
    { upTo: 925000, rate: 0.05 },
    { upTo: 1500000, rate: 0.1 },
    { upTo: Infinity, rate: 0.12 },
  ] as Band[],
  firstTime: [
    { upTo: 300000, rate: 0 },
    { upTo: 500000, rate: 0.05 },
  ] as Band[],
  /** Above this price a first-time buyer gets no relief. */
  firstTimeMaxPrice: 500000,
  additionalSurcharge: 0.05,
  nonResidentSurcharge: 0.02,
  /** The surcharges do not apply below this price. */
  surchargeFrom: 40000,
};
