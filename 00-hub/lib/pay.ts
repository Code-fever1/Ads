/**
 * Take-home pay for the UK, US and Australia. Pure functions, used both by the
 * interactive calculators and by the pre-built pages under /salary.
 */
import {
  au2026,
  bandTax,
  ca2027,
  sdlt,
  uk2026,
  usFica,
  usStates,
  usYears,
  type Band,
  type CaProvinceCode,
  type FilingStatus,
  type StateCode,
  type StateRule,
} from "@/lib/figures";

/** New York's supplemental tax: what the lower brackets saved, taken back from higher incomes. */
function recaptured(rule: NonNullable<StateRule["recapture"]>, status: FilingStatus, income: number, taxable: number, tax: number) {
  if (income <= rule.over) return 0;
  const share = (from: number) => Math.min(Math.max(income - from, 0), rule.span) / rule.span;
  const first = rule.first[status];
  if (taxable <= first.upTo) return Math.max(taxable * first.rate - tax, 0) * share(rule.over);
  const step = [...rule.steps[status]].reverse().find((s) => taxable > s.over);
  return step ? step.base + step.add * share(step.from) : 0;
}

/** One year of state income tax on wages, for the states in usStates. */
export function usStateTax(
  code: StateCode,
  gross: number,
  pretax: number,
  status: FilingStatus,
  federalStandardDeduction: number,
) {
  const rule = usStates.rules[code];
  const wages = rule.deferralsTaxed ? gross : Math.max(gross - pretax, 0);
  if (rule.noTaxUpTo && wages <= rule.noTaxUpTo[status]) return 0;
  const people = rule.people?.[status] ?? 1;

  let deduction = rule.deduction?.[status] ?? 0;
  if (rule.federalDeduction) deduction += federalStandardDeduction;
  if (rule.deductionLimit && wages > rule.deductionLimit[status]) deduction = 0;
  if (rule.highIncomeDeduction && wages >= rule.highIncomeDeduction.from) {
    deduction = rule.highIncomeDeduction.amount[status];
  }
  if (rule.ficaDeductionCap) {
    deduction += Math.min(gross * (usFica.socialSecurityRate + usFica.medicareRate), rule.ficaDeductionCap);
  }
  if (rule.exemptionByIncome) {
    deduction += people * (rule.exemptionByIncome.find(([upTo]) => wages <= upTo)?.[1] ?? 0);
  }
  const low = rule.lowIncomeExemption;
  if (low && wages <= low.limit[status]) {
    deduction += people * Math.max(low.max - Math.max(wages - low.start[status], 0) * low.cut[status], 0);
  }

  const taxable = Math.max(wages - deduction, 0);
  let tax = bandTax(taxable, rule.brackets[status]);
  if (rule.entryTax && taxable > rule.entryTax.above) tax += rule.entryTax.tax;
  if (rule.recapture) {
    tax =
      wages > rule.recapture.flatOver
        ? taxable * rule.brackets[status][rule.brackets[status].length - 1].rate
        : tax + recaptured(rule.recapture, status, wages, taxable, tax);
  }
  const perPerson = rule.personCredit;
  if (perPerson && (perPerson.below === undefined || taxable < perPerson.below)) tax -= people * perPerson.amount;
  if (rule.credit) {
    const above = Math.max(wages - rule.credit.over[status], 0);
    tax -= Math.max(rule.credit.amount[status] - Math.ceil(above / 2500) * rule.credit.cut[status], 0);
  }
  return Math.max(tax, 0);
}

export function usTakeHome(input: {
  year: number;
  gross: number;
  status: FilingStatus;
  pretaxPct: number;
  /** A flat rate typed in by the user, used when no covered state is chosen. */
  statePct: number;
  state?: StateCode;
}) {
  const f = usYears.find((y) => y.year === input.year) ?? usYears[usYears.length - 1];
  const pretax = (input.gross * input.pretaxPct) / 100; // 401(k)/403(b): lowers income tax, not FICA
  const taxable = Math.max(input.gross - pretax - f.standardDeduction[input.status], 0);
  const federal = bandTax(taxable, f.brackets[input.status]);
  const socialSecurity = Math.min(input.gross, f.socialSecurityWageBase) * usFica.socialSecurityRate;
  const medicare =
    input.gross * usFica.medicareRate +
    Math.max(input.gross - usFica.additionalMedicareThreshold[input.status], 0) * usFica.additionalMedicareRate;
  const state = input.state
    ? usStateTax(input.state, input.gross, pretax, input.status, f.standardDeduction[input.status])
    : Math.max(input.gross - pretax, 0) * (input.statePct / 100);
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

/**
 * Canadian take-home pay for a full year of salary, following the annual
 * formulas in CRA guide T4127 (factors are named as in the guide). Assumes one
 * employer, only the basic personal and Canada employment amounts, and no
 * dependants or labour-sponsored fund credits.
 */
export function canadaTakeHome(input: { gross: number; province: CaProvinceCode; rrsp?: number }) {
  const f = ca2027;
  const gross = Math.max(input.gross, 0);
  const rrsp = Math.min(Math.max(input.rrsp ?? 0, 0), gross);
  const province = f.provinces[input.province];

  const cpp = Math.min(Math.max(gross - f.cpp.exemption, 0) * f.cpp.rate, f.cpp.max);
  const cpp2 = Math.min(Math.max(Math.min(gross, f.cpp2.to) - f.cpp2.from, 0) * f.cpp2.rate, f.cpp2.max);
  const ei = Math.min(Math.min(gross, f.ei.maxEarnings) * f.ei.rate, f.ei.max);
  // The extra CPP portions are a deduction; the base portion earns a tax credit.
  const deduction = cpp * (f.cpp.extraRate / f.cpp.rate) + cpp2;
  const baseCpp = Math.min(cpp * (f.cpp.baseRate / f.cpp.rate), f.cpp.baseMax);
  const taxable = Math.max(gross - rrsp - deduction, 0);

  const bandFor = (bands: [number, number, number][]) => [...bands].reverse().find(([from]) => taxable >= from)!;

  // Federal
  const [, rate, constant] = bandFor(f.federal.bands);
  const bpa = f.federal.basicAmount;
  const federalBasic =
    bpa.max - (bpa.max - bpa.min) * Math.min(Math.max((taxable - bpa.taperFrom) / (bpa.taperTo - bpa.taperFrom), 0), 1);
  const lowest = f.federal.bands[0][1];
  const federal = Math.max(
    rate * taxable -
      constant -
      lowest * federalBasic -
      lowest * (baseCpp + ei) -
      lowest * Math.min(gross, f.federal.employmentAmount),
    0,
  );

  // Provincial or territorial
  const [, pRate, pConstant] = bandFor(province.bands as [number, number, number][]);
  const pLowest = province.bands[0][1] as number;
  let claim = province.basicAmount;
  if (input.province === "MB") claim = province.basicAmount * (1 - Math.min(Math.max((taxable - 200000) / 200000, 0), 1));
  if (input.province === "YT") claim = federalBasic;
  const k1p = pLowest * claim;
  const k2p = pLowest * (baseCpp + ei);
  const k4p = input.province === "YT" ? pLowest * Math.min(gross, f.federal.employmentAmount) : 0;
  // Alberta's supplemental credit when the basic credits are large.
  const k5p = input.province === "AB" ? Math.max((k1p + k2p - 4993.92) * 0.25, 0) : 0;
  const t4 = Math.max(pRate * taxable - pConstant - k1p - k2p - k4p - k5p, 0);

  let surtax = 0;
  let healthPremium = 0;
  let reduction = 0;
  if (input.province === "ON") {
    surtax = 0.2 * Math.max(t4 - 5940, 0) + 0.36 * Math.max(t4 - 7603, 0);
    const steps: [number, number, number, number][] = [
      // above this taxable income: base premium, rate on the excess, cap
      [200000, 750, 0.25, 900],
      [72000, 600, 0.25, 750],
      [48000, 450, 0.25, 600],
      [36000, 300, 0.06, 450],
      [20000, 0, 0.06, 300],
    ];
    const step = steps.find(([from]) => taxable > from);
    if (step) healthPremium = Math.min(step[1] + step[2] * (taxable - step[0]), step[3]);
    reduction = Math.max(Math.min(t4 + surtax, 2 * 306 - (t4 + surtax)), 0);
  }
  if (input.province === "BC" && taxable <= 44952) {
    reduction = Math.max(Math.min(t4, 690 - Math.max(taxable - 25570, 0) * 0.0356), 0);
  }
  const provincial = Math.max(t4 + surtax + healthPremium - reduction, 0);

  const takeHome = gross - rrsp - federal - provincial - cpp - cpp2 - ei;
  return { gross, rrsp, taxable, federal, provincial, healthPremium, cpp, cpp2, ei, takeHome };
}
