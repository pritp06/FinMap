import { useState } from 'react';
import { Link } from 'react-router-dom';
import { compareSipVsLumpSum } from '../../lib/calculations/finance';
import { validateNumberRange } from '../../lib/validation/inputs';
import { formatInr } from '../../lib/formatting/currency';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import styles from './Tools.module.css';

export function SipVsLumpSumPage() {
  useDocumentTitle('SIP vs Lump-Sum Comparison');
  const [monthlyRaw, setMonthlyRaw] = useState('5000');
  const [yearsRaw, setYearsRaw] = useState('10');
  const [rateRaw, setRateRaw] = useState('12');

  const mVal = validateNumberRange(monthlyRaw, 'Monthly SIP amount (₹)', 500, 10_00_000);
  const yVal = validateNumberRange(yearsRaw, 'Duration (years)', 1, 40, { integer: true });
  const rVal = validateNumberRange(rateRaw, 'Assumed annual return (%)', 0, 30);

  const isValid = mVal.ok && yVal.ok && rVal.ok;
  const comparison = isValid ? compareSipVsLumpSum(mVal.value, yVal.value, rVal.value) : null;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/tools" style={{ fontSize: '0.85rem' }}>
        ← Back to Tools
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge status="sample" label="Illustrative Constant-Rate Comparison" />
        </div>
        <h1 style={{ margin: 0 }}>SIP vs Lump-Sum Comparison</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Compare investing total capital steadily via a monthly SIP versus investing the exact same
          total capital upfront on Day 1—using identical rate assumptions.
        </p>
      </header>

      <div className={styles.calculatorLayout}>
        <form className={styles.formPanel} onSubmit={(e) => e.preventDefault()} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="comp-monthly" className={styles.fieldLabel}>
              Monthly SIP (₹)
            </label>
            <input
              id="comp-monthly"
              type="number"
              className={styles.fieldInput}
              value={monthlyRaw}
              onChange={(e) => setMonthlyRaw(e.target.value)}
            />
            {!mVal.ok && <span className={styles.fieldError}>{mVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="comp-years" className={styles.fieldLabel}>
              Horizon (Years)
            </label>
            <input
              id="comp-years"
              type="number"
              className={styles.fieldInput}
              value={yearsRaw}
              onChange={(e) => setYearsRaw(e.target.value)}
            />
            {!yVal.ok && <span className={styles.fieldError}>{yVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="comp-rate" className={styles.fieldLabel}>
              Assumed Annual Rate (%)
            </label>
            <input
              id="comp-rate"
              type="number"
              step={0.5}
              className={styles.fieldInput}
              value={rateRaw}
              onChange={(e) => setRateRaw(e.target.value)}
            />
            {!rVal.ok && <span className={styles.fieldError}>{rVal.error}</span>}
          </div>
        </form>

        <div className={styles.resultsPanel} aria-live="polite">
          {comparison ? (
            <>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Metric</th>
                      <th scope="col">Monthly SIP</th>
                      <th scope="col">Equivalent Lump-Sum Upfront</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Total Capital Deployed</th>
                      <td className="tabular-nums">{formatInr(comparison.sip.totalInvested)}</td>
                      <td className="tabular-nums">{formatInr(comparison.lumpSum.principal)}</td>
                    </tr>
                    <tr>
                      <th scope="row">Estimated Gain</th>
                      <td className="tabular-nums">{formatInr(comparison.sip.estimatedGain)}</td>
                      <td className="tabular-nums">
                        {formatInr(comparison.lumpSum.estimatedGain)}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Estimated Ending Value</th>
                      <td className="tabular-nums">
                        <strong>{formatInr(comparison.sip.estimatedValue)}</strong>
                      </td>
                      <td className="tabular-nums">
                        <strong>{formatInr(comparison.lumpSum.estimatedValue)}</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <EducationalNotice title="Neither Method Is Universally Superior">
                Under a smooth constant positive return, a Lump-Sum ends higher simply because all
                rupees stay invested from Day 1. In real life, most salaried investors do not sit on
                10 years of future savings upfront—and in volatile or falling markets, SIPs help
                stagger entry risk through rupee-cost averaging.
              </EducationalNotice>
            </>
          ) : (
            <EducationalNotice tone="amber" title="Check input fields">
              Provide valid numbers to run the comparison.
            </EducationalNotice>
          )}
        </div>
      </div>
    </div>
  );
}
