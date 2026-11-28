import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Explore.module.css';

type Participant = {
  id: string;
  layer: string;
  name: string;
  shortRole: string;
  explanation: string;
  keyDistinction: string;
  glossaryId: string;
};

const PARTICIPANTS: Participant[] = [
  {
    id: 'sebi',
    layer: 'Market Regulator',
    name: 'SEBI (Securities and Exchange Board of India)',
    shortRole: 'Protects investors & enforces capital market rules',
    explanation:
      'SEBI sets regulations for stock exchanges, stockbrokers, mutual funds, depositories, IPO disclosures, and research analysts. It operates SCORES for investor complaints.',
    keyDistinction:
      'SEBI ensures fair rules and disclosures—it never guarantees profits or picks stocks.',
    glossaryId: 'sebi',
  },
  {
    id: 'rbi',
    layer: 'Monetary & Banking Regulator',
    name: 'RBI (Reserve Bank of India)',
    shortRole: 'Central bank overseeing money, banks, UPI & government debt',
    explanation:
      'While SEBI regulates equities and mutual funds, RBI regulates commercial banks, payment rails (UPI/NEFT), currency, repo interest rates, and Government Securities (G-Secs).',
    keyDistinction:
      'Your savings bank account and UPI mandates fall under RBI; your Demat shares fall under SEBI.',
    glossaryId: 'rbi',
  },
  {
    id: 'exchanges',
    layer: 'Trading Venues',
    name: 'NSE & BSE (Stock Exchanges)',
    shortRole: 'Electronic order-matching marketplaces',
    explanation:
      'The National Stock Exchange (NSE) and Bombay Stock Exchange (BSE) provide transparent electronic order books where buyers and sellers discover prices across India.',
    keyDistinction: 'Exchanges match orders—they do not store your shares long term.',
    glossaryId: 'nse',
  },
  {
    id: 'clearing',
    layer: 'Post-Trade Guarantee',
    name: 'Clearing Corporations (NCL & ICCL)',
    shortRole: 'Central counterparty guaranteeing settlement',
    explanation:
      'After NSE or BSE matches a trade, the Clearing Corporation calculates net cash and share obligations and guarantees that every buyer receives shares and every seller receives payment.',
    keyDistinction: 'Eliminates bilateral default risk between anonymous buyers and sellers.',
    glossaryId: 'clearing-corporation',
  },
  {
    id: 'depositories',
    layer: 'Central Electronic Vaults',
    name: 'NSDL & CDSL (Depositories)',
    shortRole: 'Store dematerialised shares electronically',
    explanation:
      'India has two central depositories: NSDL and CDSL. They maintain electronic records of share ownership and execute debits/credits at settlement.',
    keyDistinction:
      'Think of NSDL and CDSL as central vaults—you access them via a DP, not directly.',
    glossaryId: 'nsdl',
  },
  {
    id: 'dp-broker',
    layer: 'Investor Interface',
    name: 'Stockbrokers & Depository Participants (DPs)',
    shortRole: 'Your account bridge to exchanges and depositories',
    explanation:
      'A SEBI-registered stockbroker runs your Trading Account to route orders to NSE/BSE. A Depository Participant (DP)—often the same firm or a bank—operates your Demat account linked to NSDL or CDSL.',
    keyDistinction:
      'Even if a broker shuts down, shares safely recorded in your NSDL/CDSL Demat account remain yours.',
    glossaryId: 'dp',
  },
  {
    id: 'rta',
    layer: 'Issuer Registry',
    name: 'RTAs (Registrars and Transfer Agents)',
    shortRole: 'Maintain company shareholder registers & IPO allotments',
    explanation:
      'RTAs work for companies and mutual funds to process IPO allotments, maintain investor records, and coordinate dividend or corporate-action payouts.',
    keyDistinction:
      'RTAs serve the issuing company/AMC; DPs serve you as the Demat account holder.',
    glossaryId: 'rta',
  },
];

export function MarketEcosystemPage() {
  useDocumentTitle('Indian Market Ecosystem');
  const [selectedId, setSelectedId] = useState<string>('sebi');
  const active = PARTICIPANTS.find((p) => p.id === selectedId) ?? PARTICIPANTS[0]!;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/explore" style={{ fontSize: '0.85rem' }}>
        ← Back to Explore
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          Interactive Ecosystem Map
        </p>
        <h1 style={{ margin: 0 }}>Who Runs the Indian Stock Market?</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Select any institution below to inspect its exact job, how it connects to your money and
          shares, and how it differs from the others.
        </p>
      </header>

      <div className={styles.ecosystemLayout}>
        <div
          className={styles.diagramCanvas}
          role="region"
          aria-label="Market institutions selector"
        >
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {PARTICIPANTS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`${styles.nodeBtn} ${isSelected ? styles.nodeBtnActive : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <div className="eyebrow" style={{ fontSize: '0.68rem', marginBottom: '0.15rem' }}>
                    {item.layer}
                  </div>
                  <strong style={{ display: 'block', fontSize: '1rem' }}>{item.name}</strong>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {item.shortRole}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className={styles.detailPanel} aria-live="polite">
          <p className="eyebrow" style={{ margin: '0 0 0.3rem' }}>
            {active.layer}
          </p>
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.5rem' }}>{active.name}</h2>
          <p style={{ margin: '0 0 1rem' }}>{active.explanation}</p>
          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.9rem',
            }}
          >
            <strong>Key distinction:</strong> {active.keyDistinction}
          </div>

          <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link
              to={`/glossary/${active.glossaryId}`}
              className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
            >
              <span>Read Glossary Definition</span>
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link to="/lesson/lesson-2-2" className={`${uiStyles.button} ${uiStyles.buttonGhost}`}>
              <span>Open Module 2 Lesson</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
