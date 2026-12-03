import { useState } from 'react';
import { Link } from 'react-router-dom';
import { simulateIpoApplication } from '../../lib/calculations/finance';
import { validateNumberRange } from '../../lib/validation/inputs';
import { formatIndianNumber, formatInr } from '../../lib/formatting/currency';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import styles from './Tools.module.css';

export function IpoSimulatorPage() {
  useDocumentTitle('IPO Application Simulator');
  const [priceRaw, setPriceRaw] = useState('300');
  const [lotSizeRaw, setLotSizeRaw] = useState('50');
  const [lotsRaw, setLotsRaw] = useState('2');

  const pVal = validateNumberRange(priceRaw, 'Issue / Cut-off price (₹)', 10, 50_000);
  const sVal = validateNumberRange(lotSizeRaw, 'Shares per lot', 1, 5_000, { integer: true });
  const lVal = validateNumberRange(lotsRaw, 'Number of lots applied', 1, 100, { integer: true });

  const isValid = pVal.ok && sVal.ok && lVal.ok;
  const sim = isValid ? simulateIpoApplication(pVal.value, sVal.value, lVal.value) : null;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/tools" style={{ fontSize: '0.85rem' }}>
        ← Back to Tools
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge
            status="simulated"
            label="Hypothetical Simulator — Never Predicts Allotment"
          />
        </div>
        <h1 style={{ margin: 0 }}>IPO Application Simulator</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Calculate exact ASBA/UPI blocked application amounts from issue price and lot size, see
          when an application crosses the ₹2,00,000 Retail limit, and inspect hypothetical allotment
          scenarios.
        </p>
      </header>

      <div className={styles.calculatorLayout}>
        <form className={styles.formPanel} onSubmit={(e) => e.preventDefault()} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="ipo-price" className={styles.fieldLabel}>
              Illustrative Issue / Cut-off Price (₹)
            </label>
            <input
              id="ipo-price"
              type="number"
              className={styles.fieldInput}
              value={priceRaw}
              onChange={(e) => setPriceRaw(e.target.value)}
            />
            {!pVal.ok && <span className={styles.fieldError}>{pVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="ipo-lot-size" className={styles.fieldLabel}>
              Lot Size (Shares per Lot)
            </label>
            <input
              id="ipo-lot-size"
              type="number"
              className={styles.fieldInput}
              value={lotSizeRaw}
              onChange={(e) => setLotSizeRaw(e.target.value)}
            />
            {!sVal.ok && <span className={styles.fieldError}>{sVal.error}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="ipo-lots" className={styles.fieldLabel}>
              Number of Lots Applied
            </label>
            <input
              id="ipo-lots"
              type="number"
              inputMode="numeric"
              className={styles.fieldInput}
              value={lotsRaw}
              onChange={(e) => setLotsRaw(e.target.value)}
            />
            <input
              type="range"
              aria-label="Adjust number of IPO lots slider"
              min={1}
              max={20}
              step={1}
              className={styles.rangeInput}
              value={lVal.ok ? Math.min(20, lVal.value) : 2}
              onChange={(e) => setLotsRaw(e.target.value)}
            />
            {!lVal.ok && <span className={styles.fieldError}>{lVal.error}</span>}
          </div>
        </form>

        <div className={styles.resultsPanel} aria-live="polite">
          {sim ? (
            <>
              <div className={styles.kpiRow}>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Total Shares Applied</div>
                  <div className={`${styles.kpiValue} tabular-nums`}>
                    {formatIndianNumber(sim.totalSharesApplied, 0)}
                  </div>
                </div>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>ASBA / UPI Blocked Amount</div>
                  <div className={`${styles.kpiValue} tabular-nums`}>
                    {formatInr(sim.applicationAmount)}
                  </div>
                </div>
                <div className={styles.kpiCard}>
                  <div className={styles.kpiLabel}>Investor Category</div>
                  <div style={{ marginTop: '0.35rem', fontWeight: 700, fontSize: '0.98rem' }}>
                    {sim.categoryLabel}
                  </div>
                </div>
              </div>

              {sim.exceedsRetailLimit && (
                <EducationalNotice tone="amber" title="Application Exceeds ₹2,00,000 Retail Cap">
                  Applications above ₹2,00,000 move out of the Retail Individual Investor (RII)
                  category into the Non-Institutional Investor (NII / HNI) bucket, which has
                  different allotment rules and cannot use standard retail cut-off bidding.
                </EducationalNotice>
              )}

              <div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                  Hypothetical Allotment Scenarios (Educational)
                </h2>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">Hypothetical Demand</th>
                        <th scope="col">Example Outcome</th>
                        <th scope="col">Blocked Funds Unblocked</th>
                        <th scope="col">Why This Happens</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sim.scenarios.map((sc) => (
                        <tr key={sc.label}>
                          <th scope="row">{sc.label}</th>
                          <td className="tabular-nums">
                            {sc.hypotheticalAllotmentLots} lot(s) ({formatInr(sc.allottedValue)})
                          </td>
                          <td className="tabular-nums">{formatInr(sc.refundAmount)}</td>
                          <td>{sc.hypotheticalProbabilityNote}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <EducationalNotice tone="rust" title="Simulator Does Not Predict Real IPO Allotment">
                Real IPO allotment depends on exact exchange-verified applications, category rules,
                and computerised lottery outcomes handled by the RTA. Applying never guarantees
                receiving shares or listing-day gains.
              </EducationalNotice>
            </>
          ) : (
            <EducationalNotice tone="amber" title="Enter valid IPO terms">
              Please enter positive numbers for issue price, lot size, and lots.
            </EducationalNotice>
          )}
        </div>
      </div>
    </div>
  );
}
