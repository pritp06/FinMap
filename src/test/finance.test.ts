import { describe, expect, it } from 'vitest';
import {
  calculateCompoundInterest,
  calculateInflationImpact,
  calculateSip,
  compareSipVsLumpSum,
  simulateIpoApplication,
} from '../lib/calculations/finance';
import { formatInr, formatInrCompact } from '../lib/formatting/currency';
import { validateNumberRange } from '../lib/validation/inputs';
import {
  createDefaultVirtualPortfolio,
  executeSimulatedOrder,
} from '../lib/storage/virtualTradingStorage';

describe('Financial calculations', () => {
  it('computes SIP with 0% rate equal to total invested', () => {
    const res = calculateSip({
      monthlyContribution: 5000,
      years: 3,
      annualRatePercent: 0,
      timing: 'beginning',
    });
    expect(res.totalInvested).toBe(1_80_000);
    expect(res.estimatedValue).toBe(1_80_000);
    expect(res.estimatedGain).toBe(0);
    expect(res.yearlySchedule).toHaveLength(3);
  });

  it('gives slightly higher SIP value for beginning-of-month vs end-of-month', () => {
    const begin = calculateSip({
      monthlyContribution: 10000,
      years: 10,
      annualRatePercent: 12,
      timing: 'beginning',
    });
    const end = calculateSip({
      monthlyContribution: 10000,
      years: 10,
      annualRatePercent: 12,
      timing: 'end',
    });
    expect(begin.totalInvested).toBe(12_00_000);
    expect(begin.estimatedValue).toBeGreaterThan(end.estimatedValue);
    expect(Math.round(end.estimatedValue)).toBe(2300387);
  });

  it('computes compound interest accurately across frequencies', () => {
    const annual = calculateCompoundInterest({
      principal: 1_00_000,
      annualRatePercent: 10,
      years: 2,
      compoundingPerYear: 1,
    });
    expect(Math.round(annual.estimatedValue)).toBe(121000);

    const quarterly = calculateCompoundInterest({
      principal: 1_00_000,
      annualRatePercent: 10,
      years: 2,
      compoundingPerYear: 4,
    });
    expect(quarterly.estimatedValue).toBeGreaterThan(annual.estimatedValue);
  });

  it('compares SIP vs equal-capital lump sum deterministically', () => {
    const cmp = compareSipVsLumpSum(5000, 5, 10);
    expect(cmp.sip.totalInvested).toBe(3_00_000);
    expect(cmp.lumpSum.principal).toBe(3_00_000);
    expect(cmp.lumpSum.estimatedValue).toBeGreaterThan(cmp.sip.estimatedValue);
  });

  it('classifies IPO applications up to ₹2,00,000 as Retail and above as NII', () => {
    const retail = simulateIpoApplication(300, 50, 10);
    expect(retail.applicationAmount).toBe(1_50_000);
    expect(retail.exceedsRetailLimit).toBe(false);
    expect(retail.categoryLabel).toContain('Retail');

    const nii = simulateIpoApplication(300, 50, 15);
    expect(nii.applicationAmount).toBe(2_25_000);
    expect(nii.exceedsRetailLimit).toBe(true);
    expect(nii.categoryLabel).toContain('NII');
  });

  it('computes inflation purchasing power loss', () => {
    const inf = calculateInflationImpact(1_00_000, 10, 6);
    expect(inf.purchasingPowerInFuture).toBeLessThan(60_000);
    expect(inf.equivalentCostInFuture).toBeGreaterThan(1_75_000);
  });
});

describe('Formatting & validation', () => {
  it('formats INR using Indian lakh/crore grouping', () => {
    expect(formatInr(1_00_000)).toBe('₹1,00,000');
    expect(formatInrCompact(2_50_00_000)).toBe('₹2.50 Cr');
  });

  it('rejects empty, non-numeric, and out-of-range inputs cleanly', () => {
    expect(validateNumberRange('', 'Amount', 100, 5000).ok).toBe(false);
    expect(validateNumberRange('50', 'Amount', 100, 5000).ok).toBe(false);
    expect(validateNumberRange('12.5', 'Years', 1, 40, { integer: true }).ok).toBe(false);
    expect(validateNumberRange('500', 'Amount', 100, 5000)).toEqual({ ok: true, value: 500 });
  });
});

describe('Virtual trading simulation safety', () => {
  it('executes fictional BUY and SELL orders and blocks overselling', () => {
    const initial = createDefaultVirtualPortfolio();
    const buy = executeSimulatedOrder(initial, {
      symbol: 'NARMADA-SIM',
      companyName: 'Narmada Foods',
      side: 'BUY',
      mode: 'DELIVERY',
      orderType: 'MARKET',
      quantity: 10,
      executionPrice: 400,
    });
    expect(buy.ok).toBe(true);
    if (!buy.ok) return;

    expect(buy.nextState.holdings[0]?.quantity).toBe(10);
    expect(buy.nextState.cashBalance).toBeLessThan(1_00_000);

    const invalidSell = executeSimulatedOrder(buy.nextState, {
      symbol: 'NARMADA-SIM',
      companyName: 'Narmada Foods',
      side: 'SELL',
      mode: 'DELIVERY',
      orderType: 'MARKET',
      quantity: 20,
      executionPrice: 400,
    });
    expect(invalidSell.ok).toBe(false);
  });
});
