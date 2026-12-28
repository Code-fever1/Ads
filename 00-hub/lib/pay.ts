/**
 * Take-home pay for the UK, US and Australia. Pure functions, used both by the
 * interactive calculators and by the pre-built pages under /salary.
 */
import { au2026, bandTax, sdlt, uk2026, usFica, usYears, type Band, type FilingStatus } from "@/lib/figures";

export function usTakeHome(input: {
  year: number;
  gross: number;
  status: FilingStatus;
  pretaxPct: number;
  statePct: number;
}) {
  const f = usYears.find((y) => y.year === input.year) ?? usYears[usYears.length - 1];
  const pretax = (input.gross * input.pretaxPct) / 100; // 401(k)/403(b): lowers income tax, not FICA
  const taxable = Math.max(input.gross - pretax - f.standardDeduction[input.status], 0);
  const federal = bandTax(taxable, f.brackets[input.status]);
  const socialSecurity = Math.min(input.gross, f.socialSecurityWageBase) * usFica.socialSecurityRate;
  const medicare =
    input.gross * usFica.medicareRate +
    Math.max(input.gross - usFica.additionalMedicareThreshold[input.status], 0) * usFica.additionalMedicareRate;
  const state = Math.max(input.gross - pretax, 0) * (input.statePct / 100);
  const net = input.gross - pretax - federal - socialSecurity - medicare - state;
  return { pretax, taxable, federal, socialSecurity, medicare, state, net, f };
}

export type UkPlan = keyof typeof uk2026.studentLoans;

export function ukTakeHome(input: {
  gross: number;
  scotland: boolean;
  pensionPct: number;
  salarySacrifice: boolean;
  plan: UkPlan;
  postgrad: boolean;
}) {
  const f = uk2026;
  const pension = (input.gross * input.pensionPct) / 100;
  // Net pay and salary sacrifice both reduce income for tax; only salary sacrifice reduces NI-able pay.
  const taxableIncome = Math.max(input.gross - pension, 0);
  const niPay = input.salarySacrifice ? taxableIncome : input.gross;

  const allowance = Math.max(f.personalAllowance - Math.max(taxableIncome - f.taperStart, 0) / 2, 0);
  const taxable = Math.max(taxableIncome - allowance, 0);
  const incomeTax = bandTax(taxable, input.scotland ? f.scotland : f.rUK);

  const ni =
    Math.max(Math.min(niPay, f.ni.upperEarningsLimit) - f.ni.primaryThreshold, 0) * f.ni.mainRate +
    Math.max(niPay - f.ni.upperEarningsLimit, 0) * f.ni.upperRate;

  const plan = f.studentLoans[input.plan];
  // Student loan repayments use the same pay as National Insurance.
  const slPay = niPay;
  const studentLoan = plan ? Math.max(slPay - plan.threshold, 0) * plan.rate : 0;
  const postgrad = input.postgrad ? Math.max(slPay - f.postgrad.threshold, 0) * f.postgrad.rate : 0;

  const takeHome = input.gross - pension - incomeTax - ni - studentLoan - postgrad;
  return { allowance, taxable, incomeTax, ni, studentLoan, postgrad, pension, takeHome };
}

export function auTakeHome(taxable: number) {
  const f = au2026;
  const tax = bandTax(taxable, f.brackets);
  const l = f.lito;
  let lito = 0;
  if (taxable <= l.firstStep) lito = l.max;
  else if (taxable <= l.secondStep) lito = l.max - (taxable - l.firstStep) * l.firstRate;
  else if (taxable < l.cutOut) lito = l.secondBase - (taxable - l.secondStep) * l.secondRate;
  lito = Math.max(lito, 0);
  const incomeTax = Math.max(tax - lito, 0);

  const ml = f.medicare;
  let medicare = 0;
  if (taxable > ml.upperThreshold) medicare = taxable * ml.rate;
  else if (taxable > ml.lowerThreshold) medicare = (taxable - ml.lowerThreshold) * ml.shadeRate;

  return { grossTax: tax, lito, incomeTax, medicare, net: taxable - incomeTax - medicare };
}

/** The part of the income that falls in each band, and the tax on it. */
export function bandSlices(taxable: number, bands: Band[]) {
  const out: { from: number; to: number; rate: number; amount: number; tax: number }[] = [];
  let floor = 0;
  for (const band of bands) {
    if (taxable <= floor) break;
    const amount = Math.min(taxable, band.upTo) - floor;
    out.push({ from: floor, to: band.upTo, rate: band.rate, amount, tax: amount * band.rate });
    floor = band.upTo;
  }
  return out;
}

/** Stamp Duty Land Tax on a home in England or Northern Ireland. */
export function stampDuty(input: { price: number; firstTime: boolean; additional: boolean; nonResident: boolean }) {
  // A first-time buyer cannot already own a home, so the two never combine.
  const relief = input.firstTime && !input.additional && input.price <= sdlt.firstTimeMaxPrice;
  const bands = relief ? sdlt.firstTime : sdlt.standard;
  const surchargeRate =
    input.price >= sdlt.surchargeFrom
      ? (input.additional ? sdlt.additionalSurcharge : 0) + (input.nonResident ? sdlt.nonResidentSurcharge : 0)
      : 0;
  const slices = bandSlices(input.price, bands);
  const base = slices.reduce((sum, s) => sum + s.tax, 0);
  const surcharge = input.price * surchargeRate;
  return { relief, slices, base, surcharge, total: base + surcharge };
}
