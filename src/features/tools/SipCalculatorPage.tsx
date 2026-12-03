import { useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateSip, type ContributionTiming } from '../../lib/calculations/finance';
import { validateNumberRange } from '../../lib/validation/inputs';
import { formatInr } from '../../lib/formatting/currency';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { GrowthComparisonChart } from '../../components/calculators/GrowthComparisonChart';
import styles from './Tools.module.css';

const MONTHLY_PRESETS = [2000, 5000, 10000, 25000];

export function SipCalculatorPage() {
  useDocumentTitle('SIP Calculator');
  const [monthlyRaw, setMonthlyRaw] = useState('5000');
  const [yearsRaw, setYearsRaw] = useState('10');
  const [rateRaw, setRateRaw] = useState('12');
  const [timing, setTiming] = useState<ContributionTiming>('beginning');

  const monthlyVal = validateNumberRange(monthlyRaw, 'Monthly SIP amount', 100, 10_00_000);
  const yearsVal = validateNumberRange(yearsRaw, 'Duration (years)', 1, 40, { integer: true });
  const rateVal = validateNumberRange(rateRaw, 'Assumed annual return (%)', 0, 30);

  const isValid = monthlyVal.ok && yearsVal.ok && rateVal.ok;
  const result = isValid
    ? calculateSip({
        monthlyContribution: monthlyVal.value,
        years: yearsVal.value,
        annualRatePercent: rateVal.value,
        timing,
      })
    : null;

  return (
    <div className="container" style={{ paddingBlock: '2rem 3.5rem' }}>
      <Link to="/tools" style={{ fontSize: '0.85rem' }}>
        ← Back to Tools
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge status="sample" label="Illustrative Estimate — Not Guaranteed" />
        </div>
        <h1 style={{ margin: 0 }}>SIP Calculator</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Explore how regular monthly investments grow under a steady assumed rate of return.
        </p>
      </header>

      <div className={styles.calculatorLayout}>
        <form className={styles.formPanel} onSubmit={(e) => e.preventDefault()} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="sip-monthly" className={styles.fieldLabel}>
              Monthly Contribution (₹)
            </label>
            <input
              id="sip-monthly"
              type="number"
              inputMode="numeric"
              min={100}
              max={1000000}
              step={500}
              className={styles.fieldInput}
              value={monthlyRaw}
              onChange={(e) => setMonthlyRaw(e.target.value)}
            />
            <input
              type="range"
              aria-label="Adjust monthly SIP slider"
              min={500}
              max={100000}
              step={500}
              className={styles.rangeInput}
              value={monthlyVal.ok ? Math.min(100000, monthlyVal.value) : 5000}
              onChange={(e) => setMonthlyRaw(e.target.value)}
            />
            <div className={styles.presetRow}>
              {MONTHLY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`${styles.presetBtn} ${
                    monthlyVal.ok && monthlyVal.value === preset ? styles.presetBtnActive : ''
                  }`}
                  onClick={() => setMonthlyRaw(String(preset))}
                >
                  {formatInr(preset)}
                </button>
              ))}
            </div>
            {!monthlyVal.ok && <span className={styles.fieldError}>{monthlyVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="sip-years" className={styles.fieldLabel}>
              Investment Horizon (Years)
            </label>
            <input
              id="sip-years"
              type="number"
              inputMode="numeric"
              min={1}
              max={40}
              step={1}
              className={styles.fieldInput}
              value={yearsRaw}
              onChange={(e) => setYearsRaw(e.target.value)}
            />
            <input
              type="range"
              aria-label="Adjust investment horizon years slider"
              min={1}
              max={35}
              step={1}
              className={styles.rangeInput}
              value={yearsVal.ok ? Math.min(35, yearsVal.value) : 10}
              onChange={(e) => setYearsRaw(e.target.value)}
            />
            {!yearsVal.ok && <span className={styles.fieldError}>{yearsVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="sip-rate" className={styles.fieldLabel}>
              Assumed Annual Return (% p.a.)
            </label>
            <input
              id="sip-rate"
              type="number"
              inputMode="decimal"
              min={0}
              max={30}
              step={0.5}
              className={styles.fieldInput}
              value={rateRaw}
              onChange={(e) => setRateRaw(e.target.value)}
            />
            <input
              type="range"
              aria-label="Adjust assumed annual return slider"
              min={0}
              max={24}
              step={0.5}
              className={styles.rangeInput}
              value={rateVal.ok ? Math.min(24, rateVal.value) : 12}
              onChange={(e) => setRateRaw(e.target.value)}
            />
            <span className={styles.fieldHint}>
              Illustration only. Equity mutual funds fluctuate yearly; returns are never fixed.
            </span>
            {!rateVal.ok && <span className={styles.fieldError}>{rateVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="sip-timing" className={styles.fieldLabel}>
              Instalment Timing Assumption
            </label>
            <select
              id="sip-timing"
              className={styles.fieldInput}
              value={timing}
              onChange={(e) => setTiming(e.target.value as ContributionTiming)}
            >
              <option value="beginning">Beginning of each month (standard SIP)</option>
              <option value="end">End of each month</option>
            </select>
          </div>
        </form>

        <div className={styles.resultsPanel} aria-live="polite">
          {result ? (
            <>
              <div className={styles.kpiRow}>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Total Invested</div>
                  <div className={`${styles.kpiValue} tabular-nums`}>
                    {formatInr(result.totalInvested)}
                  </div>
                </div>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Estimated Gain</div>
                  <div
                    className={`${styles.kpiValue} tabular-nums`}
                    style={{ color: 'var(--brand-primary)' }}
                  >
                    +{formatInr(result.estimatedGain)}
                  </div>
                </div>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Estimated Future Value</div>
                  <div className={`${styles.kpiValue} tabular-nums`}>
                    {formatInr(result.estimatedValue)}
                  </div>
                </div>
              </div>

              <GrowthComparisonChart
                schedule={result.yearlySchedule}
                title="Year-by-Year Illustrative SIP Growth"
              />

              <EducationalNotice title="Disclosed Calculation Assumptions">
                Monthly periodic rate = Assumed Annual Rate ÷ 12 (
                {(result.monthlyRate * 100).toFixed(3)}% per month) across {result.totalMonths}{' '}
                monthly instalments contributed at the <strong>{result.timing}</strong> of each
                month, before taxes or fund expenses. This is an educational illustration, not a
                guaranteed return.
              </EducationalNotice>
            </>
          ) : (
            <EducationalNotice tone="amber" title="Enter valid numbers to view estimate">
              Fix the highlighted input field on the left to calculate an illustrative SIP
              projection.
            </EducationalNotice>
          )}
        </div>
      </div>
    </div>
  );
}
