import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LEARNING_STAGES } from '../../content/stages';
import { TOTAL_GLOSSARY_COUNT, TOTAL_LESSON_COUNT, TOTAL_MODULE_COUNT } from '../../content/stats';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { SignatureStockChart } from '../../components/charts/SignatureStockChart';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import { SAMPLE_MARKET_HIGHLIGHTS } from '../../integrations/sample-data/marketSamples';
import { defaultMarketAdapter } from '../../integrations/api/marketDataAdapter';
import type { MarketHighlight } from '../../types';
import uiStyles from '../../components/common/ui.module.css';
import styles from './HomePage.module.css';

export function HomePage() {
  useDocumentTitle('FinMap — Understand the Indian Stock Market');
  const { progress } = useLearningProgress();
  const [navSnapshot, setNavSnapshot] = useState<MarketHighlight>(
    SAMPLE_MARKET_HIGHLIGHTS[1] as MarketHighlight,
  );
  const [loadingNav, setLoadingNav] = useState(false);

  const lastVisitedId = progress.lastVisitedLessonId;
  const lastVisitedTitle = progress.lastVisitedLessonTitle;

  async function handleFetchPublicNav() {
    setLoadingNav(true);
    try {
      const result = await defaultMarketAdapter.fetchReferenceFundSnapshot();
      setNavSnapshot(result);
    } finally {
      setLoadingNav(false);
    }
  }

  return (
    <div>
      {/* Editorial Hero */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className="eyebrow" style={{ margin: '0 0 0.75rem' }}>
              Indian Stock Market Education · Zero Hype
            </p>
            <h1 style={{ margin: 0 }}>
              Understand the Indian stock market, one concept at a time.
            </h1>
            <p className="lead" style={{ marginTop: '1.1rem', maxWidth: '36rem' }}>
              FinMap turns shares, IPOs, Demat accounts, mutual funds, SIPs, and SEBI safeguards
              into clear, visual lessons and safe practice tools—built for absolute beginners in
              India.
            </p>

            <div className={styles.heroActions}>
              <Link to="/learn" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
                <span>Start Beginner Learning Path</span>
                <Icon name="arrow-right" size={16} />
              </Link>
              {lastVisitedId ? (
                <Link
                  to={`/lesson/${lastVisitedId}`}
                  className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                >
                  <span>Resume: {lastVisitedTitle ?? 'Last Lesson'}</span>
                </Link>
              ) : (
                <Link
                  to="/explore/market-ecosystem"
                  className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                >
                  <span>Explore How India’s Market Works</span>
                </Link>
              )}
            </div>

            <div className={styles.heroMeta} aria-label="Curriculum overview stats">
              <div className={styles.metaStat}>
                <span className={styles.metaNumber}>6 Stages</span>
                <span className={styles.metaLabel}>Guided beginner sequence</span>
              </div>
              <div className={styles.metaStat}>
                <span className={styles.metaNumber}>{TOTAL_MODULE_COUNT} Modules</span>
                <span className={styles.metaLabel}>{TOTAL_LESSON_COUNT} structured lessons</span>
              </div>
              <div className={styles.metaStat}>
                <span className={styles.metaNumber}>{TOTAL_GLOSSARY_COUNT} Terms</span>
                <span className={styles.metaLabel}>Plain-English A–Z glossary</span>
              </div>
              <div className={styles.metaStat}>
                <span className={styles.metaNumber}>
                  {progress.completedLessonIds.length}/{TOTAL_LESSON_COUNT}
                </span>
                <span className={styles.metaLabel}>Saved locally in browser</span>
              </div>
            </div>
          </div>

          <SignatureStockChart />
        </div>
      </section>

      {/* Six-stage structured learning path */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
                Structured Curriculum
              </p>
              <h2 style={{ margin: 0 }}>Six Stages From Zero to Responsible Investor</h2>
            </div>
            <Link to="/learn" className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}>
              <span>View all 15 modules</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>

          <div className={styles.stagesList}>
            {LEARNING_STAGES.map((stage) => (
              <article key={stage.id} className={styles.stageEntry}>
                <span className={styles.stageNum}>
                  STAGE 0{stage.number} · {stage.moduleIds.length} MODULE
                  {stage.moduleIds.length > 1 ? 'S' : ''}
                </span>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageDesc}>{stage.description}</p>
                <Link
                  to={`/learn?stage=${stage.id}`}
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    marginTop: 'auto',
                    paddingTop: '0.4rem',
                  }}
                >
                  Explore Stage {stage.number} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore & Interactive Tools */}
      <section className={styles.section}>
        <div className={`container ${styles.exploreColumns}`}>
          <div>
            <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
              Visual Explorers
            </p>
            <h2 style={{ margin: '0 0 1.25rem' }}>See How the Plumbing Connects</h2>

            <Link to="/explore/market-ecosystem" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Indian Market Ecosystem Map</h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  NSE, BSE, SEBI, NSDL, CDSL, DPs, Clearing Corporations, RTAs, and RBI explained
                  interactively.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>

            <Link to="/explore/order-flow" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                  Order-to-Settlement Lifecycle (T+1)
                </h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Trace what happens in the seconds and 24 hours after placing an equity order.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>

            <Link to="/explore/candlesticks" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                  Candlestick Explorer (Sample Data)
                </h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Inspect Open, High, Low, Close, and volume on a clearly labelled fictional stock.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>

            <Link to="/explore/comparisons" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Product & Concept Comparisons</h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Stocks vs Mutual Funds, ETFs vs Index Funds, Saving vs Investing vs Trading.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>

          <div>
            <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
              Calculators & Safe Practice
            </p>
            <h2 style={{ margin: '0 0 1.25rem' }}>Practise Numbers Without Real Money</h2>

            <Link to="/tools/sip-calculator" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>SIP & Compounding Calculators</h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Transparent assumptions, INR formatting, and SIP vs Lump-Sum scenario comparison.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>

            <Link to="/tools/ipo-simulator" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>IPO Application Simulator</h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Calculate lot amounts, retail/NII limits, and hypothetical oversubscription
                  outcomes.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>

            <Link to="/tools/virtual-trading" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Virtual Trading Sandbox</h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Practise Market & Limit orders with ₹1,00,000 fictional paper balance.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>

            <Link to="/tools/risk-inflation" className={styles.featureRow}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                  Risk, Return & Inflation Explorer
                </h3>
                <p
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  See how inflation erodes purchasing power and test market myths vs reality.
                </p>
              </div>
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Hybrid Data Transparency Section */}
      <section className="container" style={{ paddingBlock: '3rem 1rem' }}>
        <div className={styles.dataDemoPanel}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div>
              <DataStatusBadge status={navSnapshot.status} />
              <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.35rem' }}>
                How FinMap Labels Sample vs Optional External Data
              </h2>
            </div>
            <button
              type="button"
              className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
              onClick={handleFetchPublicNav}
              disabled={loadingNav}
            >
              <Icon name="refresh" size={15} />
              <span>{loadingNav ? 'Fetching public NAV...' : 'Load Optional Public AMFI NAV'}</span>
            </button>
          </div>

          <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
            Core lessons never depend on external APIs. By default, FinMap displays clearly marked
            sample baselines. You can optionally request a single public end-of-day mutual fund NAV
            via a provider-neutral adapter (with instant sample fallback if offline).
          </p>

          <div
            style={{
              display: 'grid',
              gap: '0.75rem',
              gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Instrument</div>
              <strong>{navSnapshot.label}</strong>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Value & Change</div>
              <strong className="tabular-nums">
                {navSnapshot.value} · {navSnapshot.changeLabel}
              </strong>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Source & Date ({navSnapshot.asOf})
              </div>
              <span style={{ fontSize: '0.85rem' }}>{navSnapshot.sourceName}</span>
            </div>
          </div>

          <p style={{ margin: '0.75rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {navSnapshot.note}
          </p>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <EducationalNotice title="FinMap Is Education Only — Never Investment Advice">
            No account login is required. Learning progress is stored locally in your browser and
            does not sync across devices. FinMap never connects to brokers, never places real
            orders, and never recommends specific stocks or funds to buy or sell.
          </EducationalNotice>
        </div>
      </section>
    </div>
  );
}
