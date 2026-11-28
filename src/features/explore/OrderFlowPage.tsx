import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Explore.module.css';

const SETTLEMENT_STEPS = [
  {
    step: 1,
    timing: 'T Day · 09:15–15:30 IST',
    title: 'Investor Places a Buy Order',
    actor: 'You -> Trading Account (Broker)',
    detail:
      'You select a delivery equity order (Market or Limit) in your broker app. Your broker verifies that sufficient cash balance is available from your linked Bank/Trading ledger.',
  },
  {
    step: 2,
    timing: 'T Day · Milliseconds',
    title: 'Exchange Matches Buyer & Seller',
    actor: 'NSE / BSE Order Book',
    detail:
      'The stock exchange’s automated matching engine pairs your buy order with an anonymous seller’s matching sell order based on price-time priority.',
  },
  {
    step: 3,
    timing: 'T Day · End of Day',
    title: 'Clearing Corporation Nets Obligations',
    actor: 'NCL / ICCL',
    detail:
      'The Clearing Corporation steps in as central counterparty, generates your Contract Note (sent by your broker within 24 hours), and guarantees settlement.',
  },
  {
    step: 4,
    timing: 'T+1 Working Day',
    title: 'Pay-In & Pay-Out of Cash and Shares',
    actor: 'Bank <-> Clearing Corp <-> NSDL/CDSL',
    detail:
      'On the next settlement working day (T+1), the seller’s shares move out via their DP/Depository, funds settle across clearing banks, and the shares are credited to your Demat account.',
  },
  {
    step: 5,
    timing: 'Post-Settlement',
    title: 'Confirmed in Demat & CAS',
    actor: 'NSDL / CDSL -> Your DP & CAS',
    detail:
      'Your shares now sit securely in your Demat vault under your PAN. They appear on your next Consolidated Account Statement (CAS) and earn any future dividends/corporate actions.',
  },
];

export function OrderFlowPage() {
  useDocumentTitle('Order & Settlement Flow (T+1)');
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SETTLEMENT_STEPS[activeIndex]!;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/explore" style={{ fontSize: '0.85rem' }}>
        ← Back to Explore
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          Trade Lifecycle Visualiser
        </p>
        <h1 style={{ margin: 0 }}>From Clicking Buy to Demat Delivery (T+1)</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Step through the five stages that move cash from your bank and shares into your NSDL or
          CDSL Demat account.
        </p>
      </header>

      <div className={styles.ecosystemLayout}>
        <div className={styles.diagramCanvas}>
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {SETTLEMENT_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                aria-pressed={idx === activeIndex}
                className={`${styles.nodeBtn} ${idx === activeIndex ? styles.nodeBtnActive : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <div
                  className="font-mono"
                  style={{ fontSize: '0.72rem', color: 'var(--brand-primary)' }}
                >
                  STEP {item.step} · {item.timing}
                </div>
                <strong style={{ display: 'block' }}>{item.title}</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {item.actor}
                </span>
              </button>
            ))}
          </div>
        </div>

        <aside className={styles.detailPanel} aria-live="polite">
          <span
            className="font-mono"
            style={{ fontSize: '0.78rem', color: 'var(--brand-primary)' }}
          >
            STEP {current.step} OF {SETTLEMENT_STEPS.length} · {current.timing}
          </span>
          <h2 style={{ margin: '0.35rem 0 0.75rem', fontSize: '1.5rem' }}>{current.title}</h2>
          <p style={{ margin: '0 0 1rem' }}>{current.detail}</p>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <strong>Participants:</strong> {current.actor}
          </p>

          <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
            >
              <Icon name="arrow-left" size={15} />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={activeIndex === SETTLEMENT_STEPS.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(SETTLEMENT_STEPS.length - 1, i + 1))}
              className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
            >
              <span>Next step</span>
              <Icon name="arrow-right" size={15} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
