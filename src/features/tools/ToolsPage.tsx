import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Tools.module.css';

const TOOL_CARDS = [
  {
    to: '/tools/sip-calculator',
    badge: 'Illustrative Calculator',
    title: 'SIP Calculator',
    desc: 'Estimate how steady monthly investing compounds over years, with transparent rate conversion and beginning/end-of-month timing.',
  },
  {
    to: '/tools/compound-interest',
    badge: 'Illustrative Calculator',
    title: 'Compound Interest Calculator',
    desc: 'See how principal, optional monthly additions, and annual/quarterly/monthly compounding work together.',
  },
  {
    to: '/tools/sip-vs-lumpsum',
    badge: 'Scenario Comparison',
    title: 'SIP vs Lump-Sum Comparison',
    desc: 'Compare deploying equal total capital gradually via SIP versus upfront as a lump sum under identical assumptions.',
  },
  {
    to: '/tools/ipo-simulator',
    badge: 'Hypothetical Simulator',
    title: 'IPO Application Simulator',
    desc: 'Calculate lot application amounts, see Retail vs NII categories, and explore hypothetical oversubscription outcomes.',
  },
  {
    to: '/tools/virtual-trading',
    badge: 'Fictional Practice Sandbox',
    title: 'Virtual Trading Practice',
    desc: 'Practise Market and Limit orders with ₹1,00,000 fictional paper cash and conceptual statutory charges—zero real money.',
  },
  {
    to: '/tools/risk-inflation',
    badge: 'Interactive Explorer',
    title: 'Risk, Return & Inflation Tools',
    desc: 'Measure inflation’s purchasing-power erosion in INR, inspect the risk-return spectrum, and separate myths from reality.',
  },
];

export function ToolsPage() {
  useDocumentTitle('Tools & Simulators');

  return (
    <div>
      <section className={styles.pageHeader}>
        <div className="container">
          <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
            Educational Calculators & Simulators
          </p>
          <h1 style={{ margin: 0 }}>Practise Financial Concepts Safely</h1>
          <p className="lead reading-column" style={{ marginTop: '0.75rem' }}>
            Every calculator and simulation discloses its formula assumptions clearly and uses
            illustrative or fictional numbers—never real money, brokerage orders, or return
            guarantees.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.toolsGrid}>
          {TOOL_CARDS.map((card) => (
            <article key={card.to} className={styles.toolCard}>
              <div>
                <DataStatusBadge
                  status={
                    card.badge.includes('Fictional') || card.badge.includes('Hypothetical')
                      ? 'simulated'
                      : 'sample'
                  }
                  label={card.badge}
                />
              </div>
              <h2 style={{ margin: 0, fontSize: '1.4rem' }}>{card.title}</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', flex: 1 }}>{card.desc}</p>
              <div>
                <Link to={card.to} className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
                  <span>Open tool</span>
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <EducationalNotice title="No Guarantees or Real Brokerage Connections">
          Calculator results depend entirely on the illustrative return rates you enter. Real market
          returns fluctuate year to year and are never guaranteed.
        </EducationalNotice>
      </div>
    </div>
  );
}
