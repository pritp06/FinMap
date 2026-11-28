import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './Explore.module.css';

type ComparisonTab = 'stock-vs-mf' | 'etf-vs-mf' | 'saving-investing-trading';

export function ProductComparisonsPage() {
  useDocumentTitle('Product Comparisons');
  const [tab, setTab] = useState<ComparisonTab>('stock-vs-mf');

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/explore" style={{ fontSize: '0.85rem' }}>
        ← Back to Explore
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          Side-by-Side Comparisons
        </p>
        <h1 style={{ margin: 0 }}>Compare Investment Structures Clearly</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Understand how Indian market products differ in ownership, accounts required, liquidity,
          and risk—without claiming one fits everyone.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Comparison topics"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBlock: '1.5rem' }}
      >
        {[
          { id: 'stock-vs-mf' as const, label: 'Individual Stocks vs Mutual Funds' },
          { id: 'etf-vs-mf' as const, label: 'ETFs vs Index Mutual Funds' },
          { id: 'saving-investing-trading' as const, label: 'Saving vs Investing vs Trading' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            style={{
              padding: '0.5rem 0.95rem',
              borderRadius: '999px',
              border: '1px solid var(--border-strong)',
              background: tab === item.id ? 'var(--brand-primary)' : 'var(--bg-elevated)',
              color: tab === item.id ? 'var(--text-inverse)' : 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'stock-vs-mf' && (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">Individual Stocks</th>
                <th scope="col">Equity Mutual Funds</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">What You Hold</th>
                <td>Direct shares in one chosen company</td>
                <td>Units in a diversified basket of dozens of companies</td>
              </tr>
              <tr>
                <th scope="row">Research Effort</th>
                <td>High — you study businesses, financial statements, and risks yourself</td>
                <td>Lower — AMC fund manager or index rule runs the basket</td>
              </tr>
              <tr>
                <th scope="row">Concentration Risk</th>
                <td>High if you own only a few stocks</td>
                <td>Built-in diversification across sectors/companies</td>
              </tr>
              <tr>
                <th scope="row">Fees</th>
                <td>Brokerage + statutory trade taxes; zero ongoing AMC management fee</td>
                <td>Ongoing Total Expense Ratio (TER) and possible exit load</td>
              </tr>
              <tr>
                <th scope="row">Account Requirement</th>
                <td>Trading + Demat + Bank accounts mandatory</td>
                <td>KYC + Bank account (Demat optional for SoA holdings)</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {tab === 'etf-vs-mf' && (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">ETF (Exchange-Traded Fund)</th>
                <th scope="col">Index Mutual Fund</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">How You Transact</th>
                <td>Live on NSE/BSE during market hours via a broker</td>
                <td>With AMC/platform at end-of-day NAV</td>
              </tr>
              <tr>
                <th scope="row">Demat Account</th>
                <td>Required</td>
                <td>Not required</td>
              </tr>
              <tr>
                <th scope="row">Pricing Risk</th>
                <td>Must check Bid-Ask spread & iNAV liquidity</td>
                <td>Always transacts at official daily NAV</td>
              </tr>
              <tr>
                <th scope="row">Monthly SIP Ease</th>
                <td>Manual or broker-specific order execution</td>
                <td>Seamless automated bank SIP mandate</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {tab === 'saving-investing-trading' && (
        <div className={styles.detailPanel}>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Dimension</th>
                  <th scope="col">Saving</th>
                  <th scope="col">Investing</th>
                  <th scope="col">Trading</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Purpose</th>
                  <td>Emergency safety & short-term bills</td>
                  <td>Long-term wealth creation & beating inflation</td>
                  <td>Profiting from short-term price fluctuations</td>
                </tr>
                <tr>
                  <th scope="row">Horizon</th>
                  <td>Days to 1–2 years</td>
                  <td>5+ years</td>
                  <td>Minutes, hours, or days</td>
                </tr>
                <tr>
                  <th scope="row">Risk Level</th>
                  <td>Low capital risk (faces inflation risk)</td>
                  <td>Moderate-to-high market volatility</td>
                  <td>High risk; demands active skill & discipline</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
