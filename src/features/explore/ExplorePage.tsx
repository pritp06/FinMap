import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Explore.module.css';

const EXPLORE_EXPERIENCES = [
  {
    to: '/explore/market-ecosystem',
    badge: 'Interactive Diagram',
    title: 'Indian Market Ecosystem',
    desc: 'Inspect how SEBI, NSE, BSE, NSDL, CDSL, Depository Participants (DPs), Clearing Corporations, RTAs, and RBI interact.',
  },
  {
    to: '/explore/order-flow',
    badge: 'Step-by-Step Flow',
    title: 'Order-to-Settlement Flow (T+1)',
    desc: 'Walk step by step from placing a buy order in your trading app to shares settling inside your Demat vault.',
  },
  {
    to: '/explore/candlesticks',
    badge: 'Illustrative Sample Data',
    title: 'Candlestick Explorer',
    desc: 'Inspect OHLC anatomy, wicks, bullish vs bearish sessions, and volume on a clearly labelled fictional stock.',
  },
  {
    to: '/explore/comparisons',
    badge: 'Side-by-Side Guides',
    title: 'Investment Product Comparisons',
    desc: 'Compare Stocks vs Mutual Funds, ETFs vs Index Mutual Funds, and Saving vs Investing vs Trading.',
  },
];

export function ExplorePage() {
  useDocumentTitle('Explore — Visual Market Guides');

  return (
    <div>
      <section className={styles.pageHeader}>
        <div className="container">
          <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
            Visual Market Maps
          </p>
          <h1 style={{ margin: 0 }}>Explore How India’s Markets Work</h1>
          <p className="lead reading-column" style={{ marginTop: '0.75rem' }}>
            Interactive diagrams and visualisations designed to turn confusing acronyms and hidden
            settlement plumbing into clear mental models.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.hubGrid}>
          {EXPLORE_EXPERIENCES.map((item) => (
            <article key={item.to} className={styles.hubCard}>
              <div>
                <DataStatusBadge
                  status={item.badge.includes('Sample') ? 'sample' : 'neutral'}
                  label={item.badge}
                />
              </div>
              <h2 style={{ margin: 0, fontSize: '1.45rem' }}>{item.title}</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', flex: 1 }}>{item.desc}</p>
              <div>
                <Link to={item.to} className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
                  <span>Open explorer</span>
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
