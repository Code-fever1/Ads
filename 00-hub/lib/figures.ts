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

// ---------------------------------------------------------------- Canada 2027

type CaProvince = {
  name: string;
  /** Taxable income where each band starts, its rate, and the CRA constant for that band. */
  bands: [from: number, rate: number, constant: number][];
  basicAmount: number;
};

export const ca2027 = {
  year: 2027,
  meta: {
    label: "Canada payroll deductions 2027 (CRA T4127, 124th edition)",
    checkedOn: "2026-12-28",
    reviewBy: "2027-12-31",
    sources: [
      {
        label: "CRA: T4127 Payroll Deductions Formulas, effective 1 January 2027",
        url: "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan/t4127-jan-payroll-deductions-formulas-computer-programs.html",
      },
    ],
  } satisfies FigureSet,
  federal: {
    bands: [
      [0, 0.14, 0],
      [60044, 0.205, 3903],
      [120088, 0.26, 10508],
      [186157, 0.29, 16092],
      [265203, 0.33, 26701],
    ] as [number, number, number][],
    /** Basic personal amount: full up to `taperFrom`, falling to `min` at `taperTo`. */
    basicAmount: { max: 16879, min: 15214, taperFrom: 186157, taperTo: 265203 },
    employmentAmount: 1540,
  },
  cpp: { exemption: 3500, rate: 0.0575, baseRate: 0.0475, extraRate: 0.01, max: 4209, baseMax: 3477 },
  cpp2: { from: 76700, to: 87400, rate: 0.04, max: 428 },
  ei: { maxEarnings: 70800, rate: 0.0164, max: 1161.12 },
  /** Quebec runs its own tax, pension and parental insurance system and is not covered. */
  provinces: {
    AB: { name: "Alberta", basicAmount: 23225, bands: [[0, 0.08, 0], [62424, 0.1, 1248], [157344, 0.12, 4395], [188813, 0.13, 6283], [251750, 0.14, 8801], [377625, 0.15, 12577]] },
    BC: { name: "British Columbia", basicAmount: 13216, bands: [[0, 0.056, 0], [50363, 0.077, 1058], [100728, 0.105, 3878], [115648, 0.1229, 5948], [140430, 0.147, 9332], [190405, 0.168, 13331], [265545, 0.205, 23156]] },
    MB: { name: "Manitoba", basicAmount: 15780, bands: [[0, 0.108, 0], [47000, 0.1275, 917], [100000, 0.174, 5567]] },
    NB: { name: "New Brunswick", basicAmount: 14019, bands: [[0, 0.094, 0], [53693, 0.14, 2470], [107388, 0.16, 4618], [198902, 0.195, 11579]] },
    NL: { name: "Newfoundland and Labrador", basicAmount: 15495, bands: [[0, 0.087, 0], [46152, 0.145, 2677], [92303, 0.158, 3877], [164792, 0.178, 7173], [230710, 0.198, 11787], [294734, 0.208, 14734], [589469, 0.213, 17681], [1178938, 0.218, 23576]] },
    NS: { name: "Nova Scotia", basicAmount: 12350, bands: [[0, 0.0879, 0], [32080, 0.1495, 1976], [64160, 0.1667, 3080], [100827, 0.175, 3917], [162624, 0.21, 9608]] },
    NT: { name: "Northwest Territories", basicAmount: 18672, bands: [[0, 0.059, 0], [54381, 0.086, 1468], [108765, 0.122, 5384], [176827, 0.1405, 8655]] },
    NU: { name: "Nunavut", basicAmount: 20170, bands: [[0, 0.04, 0], [57252, 0.07, 1718], [114503, 0.09, 4008], [186156, 0.115, 8662]] },
    ON: { name: "Ontario", basicAmount: 13261, bands: [[0, 0.0505, 0], [55023, 0.0915, 2256], [110049, 0.1116, 4468], [150000, 0.1216, 5968], [220000, 0.1316, 8168]] },
    PE: { name: "Prince Edward Island", basicAmount: 15000, bands: [[0, 0.095, 0], [33928, 0.1347, 1347], [65820, 0.166, 3407], [106890, 0.1762, 4497], [142520, 0.19, 6464], [200000, 0.2, 8464]] },
    SK: { name: "Saskatchewan", basicAmount: 21411, bands: [[0, 0.105, 0], [55950, 0.125, 1119], [159856, 0.145, 4316]] },
    YT: { name: "Yukon", basicAmount: 16879, bands: [[0, 0.064, 0], [60044, 0.09, 1561], [120088, 0.109, 3843], [186157, 0.128, 7380], [500000, 0.15, 18380]] },
  } satisfies Record<string, CaProvince>,
};

export type CaProvinceCode = keyof typeof ca2027.provinces;

// ---------------------------------------------------------------- US state income tax

export type StateRule = {
  name: string;
  /** Tax year of the figures, the latest the state has published. */
  year: number;
  brackets: Record<FilingStatus, Band[]>; // on wages less the deduction
  deduction?: Record<FilingStatus, number>;
  /** Pennsylvania taxes 401(k) contributions. */
  deferralsTaxed?: boolean;
  /** Illinois: the exemption is lost above this income. */
  deductionLimit?: Record<FilingStatus, number>;
  /** Massachusetts: Social Security and Medicare paid can be deducted, up to this much. */
  ficaDeductionCap?: number;
  /** A credit taken off the tax, reduced by `cut` for each $2,500 (or part) of income above `over`. */
  credit?: { amount: Record<FilingStatus, number>; over: Record<FilingStatus, number>; cut: Record<FilingStatus, number> };
  /** No tax at all on income up to this. */
  noTaxUpTo?: Record<FilingStatus, number>;
  /** The state also takes off the federal standard deduction of the year worked out. */
  federalDeduction?: boolean;
  /** Colorado: from this income up, only this much is taken off. */
  highIncomeDeduction?: { from: number; amount: Record<FilingStatus, number> };
  /** People counted for a per-person exemption or credit: the filer, and a spouse on a joint return. */
  people?: Record<FilingStatus, number>;
  /** Ohio: exemption per person, smaller as income rises. */
  exemptionByIncome?: [upTo: number, amount: number][];
  /** New Mexico: exemption per person on low incomes, reduced by `cut` for each dollar over `start`. */
  lowIncomeExemption?: {
    max: number;
    limit: Record<FilingStatus, number>;
    start: Record<FilingStatus, number>;
    cut: Record<FilingStatus, number>;
  };
  /** Ohio: a fixed sum added once taxable income passes `above`. */
  entryTax?: { above: number; tax: number };
  /** A credit per person, in Ohio only below a taxable income. */
  personCredit?: { amount: number; below?: number };
  /** New York: above an income, what the lower brackets saved is taken back over the next $50,000. */
  recapture?: {
    over: number;
    span: number;
    /** Above this income the top rate applies to every dollar. */
    flatOver: number;
    /** Taxable income still inside the lower brackets: the rate the taking back works towards. */
    first: Record<FilingStatus, { upTo: number; rate: number }>;
    steps: Record<FilingStatus, { over: number; from: number; base: number; add: number }[]>;
  };
  source?: Source;
};

const flat = (rate: number) => {
  const band = [{ upTo: Infinity, rate }];
  return { single: band, married: band, head: band };
};
const each = (single: number, married: number, head: number) => ({ single, married, head });
const bands = (list: [number, number][]): Band[] => list.map(([upTo, rate]) => ({ upTo, rate }));

const noWageTax = (name: string): StateRule => ({ name, year: 2027, brackets: flat(0) });

const njJoint = bands([
  [20000, 0.014], [50000, 0.0175], [70000, 0.0245], [80000, 0.035], [150000, 0.05525], [500000, 0.0637],
  [1000000, 0.0897], [Infinity, 0.1075],
]);
const maBands = bands([[1107750, 0.05], [Infinity, 0.09]]);
/** The same brackets whatever the filing status. */
const forAll = (list: [number, number][]) => {
  const band = bands(list);
  return { single: band, married: band, head: band };
};
const vaBands = forAll([[3000, 0.02], [5000, 0.03], [17000, 0.05], [Infinity, 0.0575]]);
const nyTop: [number, number][] = [[5000000, 0.0965], [25000000, 0.103], [Infinity, 0.109]];
const okJoint = bands([[7500, 0], [9800, 0.025], [14400, 0.035], [Infinity, 0.045]]);
const nmJoint = bands([[8000, 0.015], [25000, 0.032], [50000, 0.043], [100000, 0.047], [315000, 0.049], [Infinity, 0.059]]);
const onePerAdult = each(1, 2, 1);
const nyStep = (over: number, base: number, add: number, from = over) => ({ over, from, base, add });

const stateRules = {
  AK: noWageTax("Alaska"),
  AZ: {
    name: "Arizona",
    year: 2026,
    brackets: flat(0.025),
    federalDeduction: true,
    source: { label: "Arizona Joint Legislative Budget Committee: 2026 Tax Handbook", url: "https://www.azjlbc.gov/revenues/26taxbk.pdf" },
  },
  CA: {
    name: "California",
    year: 2026,
    brackets: {
      // The top step of each includes the 1% surcharge on taxable income over $1,000,000.
      single: bands([
        [11456, 0.01], [27157, 0.02], [42861, 0.04], [59498, 0.06], [75197, 0.08], [384109, 0.093],
        [460927, 0.103], [768213, 0.113], [1000000, 0.123], [Infinity, 0.133],
      ]),
      married: bands([
        [22912, 0.01], [54314, 0.02], [85722, 0.04], [118996, 0.06], [150394, 0.08], [768218, 0.093],
        [921854, 0.103], [1000000, 0.113], [1536426, 0.123], [Infinity, 0.133],
      ]),
      head: bands([
        [22927, 0.01], [54316, 0.02], [70018, 0.04], [86654, 0.06], [102356, 0.08], [522385, 0.093],
        [626864, 0.103], [1000000, 0.113], [1044771, 0.123], [Infinity, 0.133],
      ]),
    },
    deduction: each(5900, 11800, 11800),
    // The income limits are the 2025 ones, the latest published.
    credit: { amount: each(158, 316, 158), over: each(252203, 504411, 378310), cut: each(6, 12, 6) },
    source: { label: "California Franchise Tax Board: 2026 tax rate schedules", url: "https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf" },
  },
  CO: {
    name: "Colorado",
    year: 2027,
    brackets: forAll([[25000, 0.037], [100000, 0.042], [500000, 0.044], [750000, 0.074], [1000000, 0.079], [Infinity, 0.084]]),
    federalDeduction: true,
    highIncomeDeduction: { from: 300000, amount: each(1000, 2000, 1000) },
    source: { label: "Colorado Legislative Council: Amendment 87, graduated rates from 2027", url: "https://leg.colorado.gov/ballots/graduated-income-tax-2/files/blue-book" },
  },
  DE: {
    name: "Delaware",
    year: 2027,
    brackets: forAll([[2000, 0], [5000, 0.022], [10000, 0.039], [20000, 0.048], [25000, 0.052], [60000, 0.0555], [Infinity, 0.066]]),
    deduction: each(3250, 6500, 3250),
    people: onePerAdult,
    personCredit: { amount: 110 },
    source: { label: "Delaware Code, Title 30: income tax rates", url: "https://delcode.delaware.gov/title30/c011/sc01/index.html" },
  },
  FL: noWageTax("Florida"),
  GA: {
    name: "Georgia",
    year: 2026,
    brackets: flat(0.0499),
    deduction: each(15000, 30000, 15000),
    source: { label: "Georgia Department of Revenue: 2026 income tax changes", url: "https://dor.georgia.gov/taxes/important-tax-updates" },
  },
  IA: {
    name: "Iowa",
    year: 2026,
    brackets: flat(0.038),
    federalDeduction: true,
    people: each(1, 2, 2),
    personCredit: { amount: 40 },
    noTaxUpTo: each(9000, 13500, 13500),
    source: { label: "Iowa Department of Revenue: 2026 IA 1040 instructions", url: "https://revenue.iowa.gov/taxes/tax-guidance/individual-income-tax/1040-expanded-instructions/iowa-tax" },
  },
  IL: {
    name: "Illinois",
    year: 2027,
    brackets: flat(0.0495),
    deduction: each(3025, 6050, 3025),
    deductionLimit: each(250000, 500000, 250000),
    source: { label: "Illinois Department of Revenue: 2027 withholding tables", url: "https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html" },
  },
  IN: {
    name: "Indiana",
    year: 2027,
    brackets: flat(0.029),
    deduction: each(1000, 2000, 1000),
    source: { label: "Indiana Department of Revenue: Departmental Notice #1 (2027)", url: "https://www.in.gov/dor/files/dn01.pdf" },
  },
  KS: {
    name: "Kansas",
    year: 2026,
    brackets: {
      single: bands([[23000, 0.052], [Infinity, 0.0558]]),
      married: bands([[46000, 0.052], [Infinity, 0.0558]]),
      head: bands([[23000, 0.052], [Infinity, 0.0558]]),
    },
    // Standard deduction plus personal exemption.
    deduction: each(3605 + 9160, 8240 + 18320, 6180 + 11480),
    source: { label: "Kansas Statutes 79-32,110: income tax rates", url: "https://kslegislature.gov/li_2024/b2023_24/statute/079_000_0000_chapter/079_032_0000_article/079_032_0110_section/079_032_0110_k/" },
  },
  KY: {
    name: "Kentucky",
    year: 2027,
    brackets: flat(0.035),
    deduction: each(3470, 3470, 3470),
    source: { label: "Kentucky Department of Revenue: 2027 Form K-4", url: "https://revenue.ky.gov/Forms/2027%2042A804%20(K-4).pdf" },
  },
  MA: {
    name: "Massachusetts",
    year: 2026,
    brackets: { single: maBands, married: maBands, head: maBands },
    deduction: each(4400, 8800, 6800),
    ficaDeductionCap: 2000,
    source: { label: "Massachusetts Department of Revenue: tax rates", url: "https://www.mass.gov/info-details/tax-rates" },
  },
  MI: {
    name: "Michigan",
    year: 2027,
    brackets: flat(0.0425),
    deduction: each(6100, 12200, 6100),
    source: { label: "Michigan Treasury: 2027 withholding rate and exemption", url: "https://www.michigan.gov/taxes/business-taxes/withholding/calendar-year-tax-information" },
  },
  MS: {
    name: "Mississippi",
    year: 2027,
    brackets: forAll([[10000, 0], [Infinity, 0.0375]]),
    // Exemption plus standard deduction.
    deduction: each(6000 + 2300, 12000 + 4600, 8000 + 3400),
    source: { label: "Mississippi Department of Revenue: rates, exemptions and deductions", url: "https://www.dor.ms.gov/general-information" },
  },
  MT: {
    name: "Montana",
    year: 2027,
    brackets: {
      single: bands([[65000, 0.047], [Infinity, 0.054]]),
      married: bands([[130000, 0.047], [Infinity, 0.054]]),
      head: bands([[97500, 0.047], [Infinity, 0.054]]),
    },
    federalDeduction: true,
    source: { label: "Montana Department of Revenue: 2026 and 2027 rates", url: "https://revenue.mt.gov/news/recent-news/HB-337" },
  },
  NC: {
    name: "North Carolina",
    year: 2027,
    brackets: flat(0.0349),
    deduction: each(12750, 25500, 19125),
    source: { label: "North Carolina Department of Revenue: 2027 withholding tables", url: "https://www.ncdor.gov/income-tax-withholding-tables-and-instructions-employers/open" },
  },
  NH: noWageTax("New Hampshire"),
  NJ: {
    name: "New Jersey",
    year: 2026,
    brackets: {
      single: bands([
        [20000, 0.014], [35000, 0.0175], [40000, 0.035], [75000, 0.05525], [500000, 0.0637], [1000000, 0.0897],
        [Infinity, 0.1075],
      ]),
      married: njJoint,
      head: njJoint,
    },
    deduction: each(1000, 2000, 1000),
    noTaxUpTo: each(10000, 20000, 20000),
    source: { label: "New Jersey Division of Taxation: tax rate schedules", url: "https://www.nj.gov/treasury/taxation/pdf/current/njtaxratesch.pdf" },
  },
  NM: {
    name: "New Mexico",
    year: 2025,
    brackets: {
      single: bands([[5500, 0.015], [16500, 0.032], [33500, 0.043], [66500, 0.047], [210000, 0.049], [Infinity, 0.059]]),
      married: nmJoint,
      head: nmJoint,
    },
    federalDeduction: true,
    people: onePerAdult,
    lowIncomeExemption: { max: 2500, limit: each(36667, 55000, 55000), start: each(20000, 30000, 30000), cut: each(0.15, 0.1, 0.1) },
    source: { label: "New Mexico Taxation and Revenue: 2025 tax rate table", url: "https://realfile.tax.newmexico.gov/2025trt.pdf" },
  },
  NV: noWageTax("Nevada"),
  NY: {
    name: "New York",
    year: 2027,
    brackets: {
      single: bands([[8500, 0.038], [11700, 0.043], [13900, 0.0505], [80650, 0.053], [215400, 0.058], [1077550, 0.0685], ...nyTop]),
      married: bands([[17150, 0.038], [23600, 0.043], [27900, 0.0505], [161550, 0.053], [323200, 0.058], [2155350, 0.0685], ...nyTop]),
      head: bands([[12800, 0.038], [17650, 0.043], [20900, 0.0505], [107650, 0.053], [269300, 0.058], [1616450, 0.0685], ...nyTop]),
    },
    deduction: each(8000, 16050, 11200),
    // Tax Law section 601(d-6), for 2027 to 2032.
    recapture: {
      over: 107650,
      span: 50000,
      flatOver: 25000000,
      first: { single: { upTo: 80650, rate: 0.058 }, married: { upTo: 27900, rate: 0.053 }, head: { upTo: 107650, rate: 0.058 } },
      steps: {
        single: [nyStep(80650, 0, 568, 107650), nyStep(215400, 568, 2261), nyStep(1077550, 2829, 30172), nyStep(5000000, 33001, 32500)],
        married: [
          nyStep(27900, 0, 333, 107650), nyStep(161550, 333, 808), nyStep(323200, 1141, 3393),
          nyStep(2155350, 4534, 60350), nyStep(5000000, 64884, 32500),
        ],
        head: [nyStep(107650, 0, 787), nyStep(269300, 787, 2827), nyStep(1616450, 3614, 45260), nyStep(5000000, 48874, 32500)],
      },
    },
    source: { label: "New York Tax Law section 601: rates and supplemental tax", url: "https://www.nysenate.gov/legislation/laws/TAX/601" },
  },
  OH: {
    name: "Ohio",
    year: 2026,
    brackets: forAll([[26050, 0], [Infinity, 0.0275]]),
    entryTax: { above: 26050, tax: 332 },
    people: onePerAdult,
    exemptionByIncome: [[40000, 2400], [80000, 2150], [499999, 1900], [Infinity, 0]],
    personCredit: { amount: 20, below: 30000 },
    source: { label: "Ohio Department of Taxation: 2026 IT 1040 instructions (draft)", url: "https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/forms/DRAFTS/2026/it1040-booklet-draft.pdf" },
  },
  OK: {
    name: "Oklahoma",
    year: 2026,
    brackets: {
      single: bands([[3750, 0], [4900, 0.025], [7200, 0.035], [Infinity, 0.045]]),
      married: okJoint,
      head: okJoint,
    },
    // Standard deduction plus $1,000 exemptions.
    deduction: each(6350 + 1000, 12700 + 2000, 9350 + 1000),
    source: { label: "Oklahoma Tax Commission: 2026 Form 511 instructions", url: "https://oklahoma.gov/content/dam/ok/en/tax/documents/forms/individuals/current/511-Pkt.pdf" },
  },
  PA: {
    name: "Pennsylvania",
    year: 2027,
    brackets: flat(0.0307),
    deferralsTaxed: true,
    source: { label: "Pennsylvania Department of Revenue: personal income tax rates", url: "https://www.pa.gov/agencies/revenue/resources/tax-rates/personal-income-tax-rates" },
  },
  SD: noWageTax("South Dakota"),
  TN: noWageTax("Tennessee"),
  TX: noWageTax("Texas"),
  VA: {
    name: "Virginia",
    year: 2027,
    brackets: vaBands,
    // Standard deduction set for 2027, plus $930 exemptions.
    deduction: each(9200 + 930, 18400 + 1860, 9200 + 930),
    noTaxUpTo: each(11949, 23899, 11949),
    source: { label: "Code of Virginia 58.1-320 to 58.1-322.03", url: "https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-322.03/" },
  },
  WA: noWageTax("Washington"),
  WY: noWageTax("Wyoming"),
} satisfies Record<string, StateRule>;

export type StateCode = keyof typeof stateRules;

export const usStates = {
  meta: {
    label: "US state income tax rules",
    checkedOn: "2026-12-28",
    reviewBy: "2027-12-31",
    sources: Object.values(stateRules).flatMap((s: StateRule) => (s.source ? [s.source] : [])),
  },
  rules: stateRules as Record<StateCode, StateRule>,
  codes: (Object.keys(stateRules) as StateCode[]).sort((a, b) => stateRules[a].name.localeCompare(stateRules[b].name)),
  /** What the figures leave out, said wherever they are shown. */
  excludes:
    "County, city and school district income taxes and state disability or paid-leave contributions are not included. Other states are not covered yet.",
};

// ---------------------------------------------------------------- US state sales tax

export type SalesTaxState = {
  code: string;
  name: string;
  /** Percent. */
  rate: number;
  note?: string;
  /** A change already set in law. */
  next?: { from: string; rate: number };
};

const st = (code: string, name: string, rate: number, extra: Partial<SalesTaxState> = {}): SalesTaxState => ({
  code,
  name,
  rate,
  ...extra,
});

export const usSalesTax = {
  meta: {
    label: "US state sales tax rates",
    checkedOn: "2026-12-28",
    reviewBy: "2027-06-30",
    sources: [
      { label: "IRS: Instructions for Schedule A, state sales tax tables (2025)", url: "https://www.irs.gov/pub/irs-pdf/i1040sca.pdf" },
      { label: "South Dakota Department of Revenue: sales and use tax", url: "https://dor.sd.gov/businesses/taxes/sales-use-tax/" },
      { label: "DC Office of Tax and Revenue: tax changes from October 2026", url: "https://otr.cfo.dc.gov/release/notice-oct-1-2026-tax-changes" },
    ],
  },
  states: [
    st("AL", "Alabama", 4),
    st("AK", "Alaska", 0, { note: "No state sales tax, but many towns charge their own." }),
    st("AZ", "Arizona", 5.6),
    st("AR", "Arkansas", 6.5),
    st("CA", "California", 7.25, { note: "Includes the 1.25% local tax charged everywhere in California." }),
    st("CO", "Colorado", 2.9),
    st("CT", "Connecticut", 6.35),
    st("DE", "Delaware", 0, { note: "No sales tax." }),
    st("DC", "District of Columbia", 6, { next: { from: "2027-10-01", rate: 7 } }),
    st("FL", "Florida", 6),
    st("GA", "Georgia", 4),
    st("HI", "Hawaii", 4, { note: "Hawaii's general excise tax, which shops usually pass on." }),
    st("ID", "Idaho", 6),
    st("IL", "Illinois", 6.25),
    st("IN", "Indiana", 7),
    st("IA", "Iowa", 6),
    st("KS", "Kansas", 6.5),
    st("KY", "Kentucky", 6),
    st("LA", "Louisiana", 5),
    st("ME", "Maine", 5.5),
    st("MD", "Maryland", 6),
    st("MA", "Massachusetts", 6.25),
    st("MI", "Michigan", 6),
    st("MN", "Minnesota", 6.875),
    st("MS", "Mississippi", 7),
    st("MO", "Missouri", 4.225),
    st("MT", "Montana", 0, { note: "No general sales tax. Some resort towns charge one." }),
    st("NE", "Nebraska", 5.5),
    st("NV", "Nevada", 6.85, { note: "Includes the 2.25% local tax charged everywhere in Nevada." }),
    st("NH", "New Hampshire", 0, { note: "No general sales tax." }),
    st("NJ", "New Jersey", 6.625),
    st("NM", "New Mexico", 4.875, { note: "New Mexico calls it gross receipts tax." }),
    st("NY", "New York", 4),
    st("NC", "North Carolina", 4.75),
    st("ND", "North Dakota", 5),
    st("OH", "Ohio", 5.75),
    st("OK", "Oklahoma", 4.5),
    st("OR", "Oregon", 0, { note: "No sales tax." }),
    st("PA", "Pennsylvania", 6),
    st("RI", "Rhode Island", 7),
    st("SC", "South Carolina", 6),
    st("SD", "South Dakota", 4.2, { next: { from: "2027-07-01", rate: 4.5 } }),
    st("TN", "Tennessee", 7),
    st("TX", "Texas", 6.25),
    st("UT", "Utah", 4.85, { note: "Local tax is added everywhere in Utah." }),
    st("VT", "Vermont", 6),
    st("VA", "Virginia", 4.3, { note: "Local tax of at least 1% is added everywhere, so the lowest total is 5.3%." }),
    st("WA", "Washington", 6.5),
    st("WV", "West Virginia", 6),
    st("WI", "Wisconsin", 5),
    st("WY", "Wyoming", 4),
  ],
};

/** The state rate in force on a date, in percent. */
export function salesTaxRate(state: SalesTaxState, today = new Date()) {
  return state.next && today.toISOString().slice(0, 10) >= state.next.from ? state.next.rate : state.rate;
}
