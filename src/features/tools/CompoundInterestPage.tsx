import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  calculateCompoundInterest,
  type CompoundingFrequency,
} from '../../lib/calculations/finance';
import { validateNumberRange } from '../../lib/validation/inputs';
import { formatInr, formatPercent } from '../../lib/formatting/currency';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { GrowthComparisonChart } from '../../components/calculators/GrowthComparisonChart';
import styles from './Tools.module.css';

export function CompoundInterestPage() {
  useDocumentTitle('Compound Interest Calculator');
  const [principalRaw, setPrincipalRaw] = useState('100000');
  const [monthlyRaw, setMonthlyRaw] = useState('0');
  const [yearsRaw, setYearsRaw] = useState('10');
  const [rateRaw, setRateRaw] = useState('10');
  const [freq, setFreq] = useState<CompoundingFrequency>(1);

  const pVal = validateNumberRange(principalRaw, 'Initial principal (₹)', 0, 10_00_00_000);
  const mVal = validateNumberRange(monthlyRaw, 'Optional monthly addition (₹)', 0, 10_00_000);
  const yVal = validateNumberRange(yearsRaw, 'Duration (years)', 1, 40, { integer: true });
  const rVal = validateNumberRange(rateRaw, 'Assumed annual rate (%)', 0, 30);

  const isValid = pVal.ok && mVal.ok && yVal.ok && rVal.ok;
  const result = isValid
    ? calculateCompoundInterest({
        principal: pVal.value,
        monthlyContribution: mVal.value,
        years: yVal.value,
        annualRatePercent: rVal.value,
        compoundingPerYear: freq,
      })
    : null;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/tools" style={{ fontSize: '0.85rem' }}>
        ← Back to Tools
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge status="sample" label="Illustrative Math Model" />
        </div>
        <h1 style={{ margin: 0 }}>Compound Interest Calculator</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Observe how principal, optional monthly additions, time, and compounding frequency work
          together.
        </p>
      </header>

      <div className={styles.calculatorLayout}>
        <form className={styles.formPanel} onSubmit={(e) => e.preventDefault()} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="ci-principal" className={styles.fieldLabel}>
              Starting Principal (₹)
            </label>
            <input
              id="ci-principal"
              type="number"
              inputMode="numeric"
              className={styles.fieldInput}
              value={principalRaw}
              onChange={(e) => setPrincipalRaw(e.target.value)}
            />
            <input
              type="range"
              aria-label="Adjust starting principal slider"
              min={1000}
              max={1000000}
              step={5000}
              className={styles.rangeInput}
              value={pVal.ok ? Math.min(1000000, pVal.value) : 100000}
              onChange={(e) => setPrincipalRaw(e.target.value)}
            />
            {!pVal.ok && <span className={styles.fieldError}>{pVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="ci-monthly" className={styles.fieldLabel}>
              Optional Monthly Contribution (₹)
            </label>
            <input
              id="ci-monthly"
              type="number"
              className={styles.fieldInput}
              value={monthlyRaw}
              onChange={(e) => setMonthlyRaw(e.target.value)}
            />
            {!mVal.ok && <span className={styles.fieldError}>{mVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="ci-years" className={styles.fieldLabel}>
              Duration (Years)
            </label>
            <input
              id="ci-years"
              type="number"
              className={styles.fieldInput}
              value={yearsRaw}
              onChange={(e) => setYearsRaw(e.target.value)}
            />
            {!yVal.ok && <span className={styles.fieldError}>{yVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="ci-rate" className={styles.fieldLabel}>
              Assumed Nominal Annual Rate (%)
            </label>
            <input
              id="ci-rate"
              type="number"
              step={0.5}
              className={styles.fieldInput}
              value={rateRaw}
              onChange={(e) => setRateRaw(e.target.value)}
            />
            {!rVal.ok && <span className={styles.fieldError}>{rVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="ci-freq" className={styles.fieldLabel}>
              Compounding Frequency
            </label>
            <select
              id="ci-freq"
              className={styles.fieldInput}
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value) as CompoundingFrequency)}
            >
              <option value={1}>Annually (1× per year)</option>
              <option value={4}>Quarterly (4× per year)</option>
              <option value={12}>Monthly (12× per year)</option>
            </select>
          </div>
        </form>

        <div className={styles.resultsPanel} aria-live="polite">
          {result ? (
            <>
              <div className={styles.kpiRow}>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Total Capital Put In</div>
                  <div className={`${styles.kpiValue} tabular-nums`}>
                    {formatInr(result.totalPrincipal)}
                  </div>
                </div>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Estimated Compound Interest</div>
                  <div
                    className={`${styles.kpiValue} tabular-nums`}
                    style={{ color: 'var(--brand-primary)' }}
                  >
                    +{formatInr(result.estimatedInterest)}
                  </div>
                </div>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Estimated Ending Value</div>
                  <div className={`${styles.kpiValue} tabular-nums`}>
                    {formatInr(result.estimatedValue)}
                  </div>
                </div>
              </div>

              <GrowthComparisonChart
                schedule={result.yearlySchedule}
                title="Illustrative Compounding Schedule"
              />

              <EducationalNotice title="Transparent Rate & Assumption Summary">
                Effective annual yield at {freq}×/year compounding:{' '}
                <strong>{formatPercent(result.effectiveAnnualRatePercent, 2)}</strong>. Outputs are
                educational illustrations before taxes and inflation.
              </EducationalNotice>
            </>
          ) : (
            <EducationalNotice tone="amber" title="Check input values">
              Please enter valid non-negative numbers within the allowed bounds.
            </EducationalNotice>
          )}
        </div>
      </div>
    </div>
  );
}
