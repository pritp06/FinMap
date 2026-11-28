/**
 * Pure financial calculation utilities for FinMap educational tools.
 * Every function makes compounding frequency, periodic rate conversion,
 * and contribution timing explicit and never rounds intermediate values.
 */

export type ContributionTiming = 'beginning' | 'end';

export type SipInput = {
  monthlyContribution: number;
  years: number;
  annualRatePercent: number;
  timing?: ContributionTiming;
};

export type YearlySnapshot = {
  year: number;
  invested: number;
  estimatedValue: number;
  estimatedGain: number;
};

export type SipResult = {
  totalInvested: number;
  estimatedValue: number;
  estimatedGain: number;
  monthlyRate: number;
  totalMonths: number;
  timing: ContributionTiming;
  yearlySchedule: YearlySnapshot[];
};

/**
 * Computes illustrative SIP future value using nominal annual rate divided by 12
 * (standard Indian mutual fund calculator convention: r = annualRate / 12 / 100).
 * Default timing is 'beginning' (annuity due: each instalment compounds for the full month).
 */
export function calculateSip(input: SipInput): SipResult {
  const timing: ContributionTiming = input.timing ?? 'beginning';
  const monthly = Math.max(0, input.monthlyContribution);
  const years = Math.max(0, Math.floor(input.years));
  const annualRate = Math.max(0, input.annualRatePercent);

  const totalMonths = years * 12;
  const monthlyRate = annualRate / 12 / 100;
  const yearlySchedule: YearlySnapshot[] = [];

  if (totalMonths === 0 || monthly === 0) {
    return {
      totalInvested: 0,
      estimatedValue: 0,
      estimatedGain: 0,
      monthlyRate,
      totalMonths,
      timing,
      yearlySchedule,
    };
  }

  let runningBalance = 0;
  let runningInvested = 0;

  for (let month = 1; month <= totalMonths; month += 1) {
    if (timing === 'beginning') {
      runningBalance = (runningBalance + monthly) * (1 + monthlyRate);
    } else {
      runningBalance = runningBalance * (1 + monthlyRate) + monthly;
    }
    runningInvested += monthly;

    if (month % 12 === 0) {
      yearlySchedule.push({
        year: month / 12,
        invested: runningInvested,
        estimatedValue: runningBalance,
        estimatedGain: runningBalance - runningInvested,
      });
    }
  }

  return {
    totalInvested: runningInvested,
    estimatedValue: runningBalance,
    estimatedGain: runningBalance - runningInvested,
    monthlyRate,
    totalMonths,
    timing,
    yearlySchedule,
  };
}

export type CompoundingFrequency = 1 | 4 | 12;

export type CompoundInterestInput = {
  principal: number;
  annualRatePercent: number;
  years: number;
  compoundingPerYear: CompoundingFrequency;
  monthlyContribution?: number;
};

export type CompoundInterestResult = {
  totalPrincipal: number;
  estimatedValue: number;
  estimatedInterest: number;
  effectiveAnnualRatePercent: number;
  yearlySchedule: YearlySnapshot[];
};

export function calculateCompoundInterest(input: CompoundInterestInput): CompoundInterestResult {
  const principal = Math.max(0, input.principal);
  const monthlyContribution = Math.max(0, input.monthlyContribution ?? 0);
  const years = Math.max(0, Math.floor(input.years));
  const annualRate = Math.max(0, input.annualRatePercent) / 100;
  const n = input.compoundingPerYear;

  const effectiveAnnualRatePercent =
    annualRate === 0 ? 0 : (Math.pow(1 + annualRate / n, n) - 1) * 100;

  const yearlySchedule: YearlySnapshot[] = [];

  if (years === 0) {
    return {
      totalPrincipal: principal,
      estimatedValue: principal,
      estimatedInterest: 0,
      effectiveAnnualRatePercent,
      yearlySchedule,
    };
  }

  // Step month-by-month so optional monthly contributions combine cleanly with chosen compounding frequency.
  let balance = principal;
  let totalPrincipal = principal;
  const monthsPerCompound = 12 / n;
  const periodicRate = annualRate / n;
  let accruedFactorMonths = 0;

  for (let month = 1; month <= years * 12; month += 1) {
    balance += monthlyContribution;
    totalPrincipal += monthlyContribution;
    accruedFactorMonths += 1;

    if (accruedFactorMonths === monthsPerCompound) {
      balance = balance * (1 + periodicRate);
      accruedFactorMonths = 0;
    }

    if (month % 12 === 0) {
      yearlySchedule.push({
        year: month / 12,
        invested: totalPrincipal,
        estimatedValue: balance,
        estimatedGain: balance - totalPrincipal,
      });
    }
  }

  return {
    totalPrincipal,
    estimatedValue: balance,
    estimatedInterest: balance - totalPrincipal,
    effectiveAnnualRatePercent,
    yearlySchedule,
  };
}

export type SipVsLumpSumComparison = {
  sip: SipResult;
  lumpSum: {
    principal: number;
    estimatedValue: number;
    estimatedGain: number;
    yearlySchedule: YearlySnapshot[];
  };
};

/**
 * Compares a monthly SIP against a Lump-Sum investment of the SAME total capital
 * deployed upfront over the same horizon and assumed annual return.
 * Educational note: real equity returns fluctuate; constant-rate math illustrates timing of capital deployment.
 */
export function compareSipVsLumpSum(
  monthlyContribution: number,
  years: number,
  annualRatePercent: number,
): SipVsLumpSumComparison {
  const sip = calculateSip({
    monthlyContribution,
    years,
    annualRatePercent,
    timing: 'beginning',
  });

  const totalCapital = sip.totalInvested;
  const lump = calculateCompoundInterest({
    principal: totalCapital,
    annualRatePercent,
    years,
    compoundingPerYear: 1,
  });

  return {
    sip,
    lumpSum: {
      principal: lump.totalPrincipal,
      estimatedValue: lump.estimatedValue,
      estimatedGain: lump.estimatedInterest,
      yearlySchedule: lump.yearlySchedule,
    },
  };
}

export type IpoScenario = {
  label: string;
  subscriptionMultiple: number;
  hypotheticalAllotmentLots: number;
  hypotheticalProbabilityNote: string;
  refundAmount: number;
  allottedValue: number;
};

export type IpoSimulationResult = {
  issuePrice: number;
  lotSize: number;
  lotsApplied: number;
  totalSharesApplied: number;
  applicationAmount: number;
  categoryLabel: 'Retail Individual Investor (RII)' | 'Non-Institutional Investor (NII / HNI)';
  exceedsRetailLimit: boolean;
  scenarios: IpoScenario[];
};

const RETAIL_IPO_LIMIT_INR = 2_00_000;

export function simulateIpoApplication(
  issuePrice: number,
  lotSize: number,
  lotsApplied: number,
): IpoSimulationResult {
  const safePrice = Math.max(1, issuePrice);
  const safeLotSize = Math.max(1, Math.floor(lotSize));
  const safeLots = Math.max(1, Math.floor(lotsApplied));

  const totalSharesApplied = safeLotSize * safeLots;
  const applicationAmount = safePrice * totalSharesApplied;
  const exceedsRetailLimit = applicationAmount > RETAIL_IPO_LIMIT_INR;
  const categoryLabel = exceedsRetailLimit
    ? 'Non-Institutional Investor (NII / HNI)'
    : 'Retail Individual Investor (RII)';

  const scenarios: IpoScenario[] = [
    {
      label: 'Undersubscribed / 1x Subscribed',
      subscriptionMultiple: 1,
      hypotheticalAllotmentLots: safeLots,
      hypotheticalProbabilityNote:
        'When valid applications are equal to or fewer than shares offered, eligible applicants generally receive full allotment.',
      allottedValue: applicationAmount,
      refundAmount: 0,
    },
    {
      label: 'Moderately Oversubscribed (3x)',
      subscriptionMultiple: 3,
      hypotheticalAllotmentLots: Math.min(1, safeLots),
      hypotheticalProbabilityNote:
        'In an oversubscribed retail book, SEBI norms prioritise giving at least 1 lot to as many valid applicants as possible via lottery before extra lots.',
      allottedValue: Math.min(1, safeLots) * safeLotSize * safePrice,
      refundAmount: Math.max(0, safeLots - 1) * safeLotSize * safePrice,
    },
    {
      label: 'Heavily Oversubscribed (15x)',
      subscriptionMultiple: 15,
      hypotheticalAllotmentLots: 0,
      hypotheticalProbabilityNote:
        'When demand far exceeds available lots, a computerised lottery assigns 1 lot to selected applicants; unselected applicants receive zero shares and their blocked ASBA/UPI funds are released.',
      allottedValue: 0,
      refundAmount: applicationAmount,
    },
  ];

  return {
    issuePrice: safePrice,
    lotSize: safeLotSize,
    lotsApplied: safeLots,
    totalSharesApplied,
    applicationAmount,
    categoryLabel,
    exceedsRetailLimit,
    scenarios,
  };
}

export type InflationResult = {
  amountToday: number;
  years: number;
  annualInflationPercent: number;
  purchasingPowerInFuture: number;
  equivalentCostInFuture: number;
  purchasingPowerLossPercent: number;
};

export function calculateInflationImpact(
  amountToday: number,
  years: number,
  annualInflationPercent: number,
): InflationResult {
  const safeAmount = Math.max(0, amountToday);
  const safeYears = Math.max(0, Math.floor(years));
  const rate = Math.max(0, annualInflationPercent) / 100;

  const factor = Math.pow(1 + rate, safeYears);
  const purchasingPowerInFuture = factor === 0 ? safeAmount : safeAmount / factor;
  const equivalentCostInFuture = safeAmount * factor;
  const purchasingPowerLossPercent =
    safeAmount === 0 ? 0 : ((safeAmount - purchasingPowerInFuture) / safeAmount) * 100;

  return {
    amountToday: safeAmount,
    years: safeYears,
    annualInflationPercent,
    purchasingPowerInFuture,
    equivalentCostInFuture,
    purchasingPowerLossPercent,
  };
}
