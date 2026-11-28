import { useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateInflationImpact } from '../../lib/calculations/finance';
import { validateNumberRange } from '../../lib/validation/inputs';
import { formatInr, formatPercent } from '../../lib/formatting/currency';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import styles from './Tools.module.css';

const RISK_SPECTRUM = [
  {
    bucket: 'Savings Account / Liquid Cash',
    volatility: 'Very Low Price Volatility',
    primaryRisk: 'Inflation Risk (purchasing power lags prices)',
    horizon: 'Immediate / Emergency',
  },
  {
    bucket: 'Government T-Bills & Short-Term Debt',
    volatility: 'Low Volatility',
    primaryRisk: 'Reinvestment & modest inflation risk',
    horizon: '3 months – 3 years',
  },
  {
    bucket: 'Hybrid Funds & Large-Cap Index Funds',
    volatility: 'Moderate to High Volatility',
    primaryRisk: 'Market swings in the short run',
    horizon: '5+ years',
  },
  {
    bucket: 'Mid-Cap & Small-Cap Equity',
    volatility: 'High Volatility & Drawdowns',
    primaryRisk: 'Sharp declines and liquidity stress during downturns',
    horizon: '7–10+ years',
  },
  {
    bucket: 'Derivatives (Futures & Options)',
    volatility: 'Extreme Leverage Risk',
    primaryRisk: 'Rapid capital loss; majority of retail traders lose money',
    horizon: 'Not a beginner wealth tool',
  },
];

const MYTHS = [
  {
    myth: 'Myth: "A ₹20 stock is always cheaper than a ₹2,000 stock."',
    reality:
      'Reality: Share price alone means nothing without share count and profits. Compare Market Capitalisation and Valuation Ratios (like P/E within the sector), not raw ticket price.',
  },
  {
    myth: 'Myth: "SIPs guarantee profits if held for 3 years."',
    reality:
      'Reality: SIPs average out entry costs, but equity returns fluctuate—if the market falls sharply in year 3, even a SIP can temporarily show losses.',
  },
  {
    myth: 'Myth: "Stock markets are pure gambling."',
    reality:
      'Reality: Short-term speculative betting on unverified tips resembles gambling. Long-term diversified investing in regulated businesses is ownership in economic growth—though risk never disappears.',
  },
];

export function RiskInflationPage() {
  useDocumentTitle('Risk, Return & Inflation Explorer');
  const [amountRaw, setAmountRaw] = useState('100000');
  const [yearsRaw, setYearsRaw] = useState('15');
  const [inflationRaw, setInflationRaw] = useState('6');

  const aVal = validateNumberRange(amountRaw, 'Amount today (₹)', 100, 10_00_00_000);
  const yVal = validateNumberRange(yearsRaw, 'Years', 1, 40, { integer: true });
  const iVal = validateNumberRange(inflationRaw, 'Assumed annual inflation (%)', 0, 20);

  const isValid = aVal.ok && yVal.ok && iVal.ok;
  const inf = isValid ? calculateInflationImpact(aVal.value, yVal.value, iVal.value) : null;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/tools" style={{ fontSize: '0.85rem' }}>
        ← Back to Tools
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge status="sample" label="Educational Illustration" />
        </div>
        <h1 style={{ margin: 0 }}>Risk, Return & Inflation Explorer</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          See why keeping all long-term savings idle in zero-growth cash carries quiet inflation
          risk—and compare where different Indian assets sit on the risk-return spectrum.
        </p>
      </header>

      <div className={styles.calculatorLayout}>
        <form className={styles.formPanel} onSubmit={(e) => e.preventDefault()} noValidate>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Inflation Purchasing-Power Check</h2>
          <div className={styles.fieldGroup}>
            <label htmlFor="inf-amount" className={styles.fieldLabel}>
              Amount Today (₹)
            </label>
            <input
              id="inf-amount"
              type="number"
              className={styles.fieldInput}
              value={amountRaw}
              onChange={(e) => setAmountRaw(e.target.value)}
            />
            {!aVal.ok && <span className={styles.fieldError}>{aVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="inf-years" className={styles.fieldLabel}>
              Years Into Future
            </label>
            <input
              id="inf-years"
              type="number"
              className={styles.fieldInput}
              value={yearsRaw}
              onChange={(e) => setYearsRaw(e.target.value)}
            />
            {!yVal.ok && <span className={styles.fieldError}>{yVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="inf-rate" className={styles.fieldLabel}>
              Assumed Annual Inflation (%)
            </label>
            <input
              id="inf-rate"
              type="number"
              step={0.5}
              className={styles.fieldInput}
              value={inflationRaw}
              onChange={(e) => setInflationRaw(e.target.value)}
            />
            {!iVal.ok && <span className={styles.fieldError}>{iVal.error}</span>}
          </div>
        </form>

        <div className={styles.resultsPanel} aria-live="polite">
          {inf ? (
            <div className={styles.kpiRow}>
              <div className={styles.kpiCard}>
                <div className={styles.kpiLabel}>Today’s Cash Value After {inf.years} Yrs</div>
                <div
                  className={`${styles.kpiValue} tabular-nums`}
                  style={{ color: 'var(--accent-rust)' }}
                >
                  {formatInr(inf.purchasingPowerInFuture)}
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  ▼ {formatPercent(inf.purchasingPowerLossPercent)} purchasing-power drop
                </span>
              </div>
              <div className={styles.kpiCard}>
                <div className={styles.kpiLabel}>Future Cost of Same Basket</div>
                <div className={`${styles.kpiValue} tabular-nums`}>
                  {formatInr(inf.equivalentCostInFuture)}
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Needed in Year {inf.years} to match today’s {formatInr(inf.amountToday)}
                </span>
              </div>
            </div>
          ) : (
            <EducationalNotice tone="amber" title="Check inputs">
              Enter valid numbers to view inflation erosion.
            </EducationalNotice>
          )}

          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
              Risk vs Return Spectrum in India
            </h2>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Instrument Bucket</th>
                    <th scope="col">Typical Volatility</th>
                    <th scope="col">Key Risk to Watch</th>
                    <th scope="col">Typical Horizon</th>
                  </tr>
                </thead>
                <tbody>
                  {RISK_SPECTRUM.map((row) => (
                    <tr key={row.bucket}>
                      <th scope="row">{row.bucket}</th>
                      <td>{row.volatility}</td>
                      <td>{row.primaryRisk}</td>
                      <td>{row.horizon}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
              Myth vs Reality Activity
            </h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {MYTHS.map((item) => (
                <article
                  key={item.myth}
                  style={{
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-elevated)',
                  }}
                >
                  <strong
                    style={{
                      display: 'block',
                      color: 'var(--accent-rust)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {item.myth}
                  </strong>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                    {item.reality}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
