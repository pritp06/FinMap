import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { TOTAL_LESSON_COUNT } from '../../content/stats';
import { Icon } from '../common/Icon';
import styles from './Shell.module.css';

const GlobalSearchModal = lazy(() =>
  import('./GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal })),
);

const PRIMARY_NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/learn', label: 'Learn', end: false },
  { to: '/explore', label: 'Explore', end: false },
  { to: '/tools', label: 'Tools', end: false },
  { to: '/glossary', label: 'Glossary', end: false },
  { to: '/quiz', label: 'Quiz', end: false },
];

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { progress, storageAvailable } = useLearningProgress();
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMobileOpen(false);
        setSearchOpen(true);
      } else if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const completedCount = progress.completedLessonIds.length;
  const totalLessons = TOTAL_LESSON_COUNT;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link to="/" className={styles.brand} aria-label="FinMap Home">
            <svg className={styles.brandMark} viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#14533D" />
              <path
                d="M12 45 L24 35 L33 39 L44 23 L52 17"
                stroke="#FAF8F4"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="52" cy="17" r="4" fill="#D99B26" />
            </svg>
            <span className={styles.brandWordmark}>
              <span className={styles.brandName}>FinMap</span>
              <span className={styles.brandTag}>India Market Primer</span>
            </span>
          </Link>

          <nav className={styles.navDesktop} aria-label="Primary navigation">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.searchTrigger}
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search lessons and glossary"
            >
              <Icon name="search" size={16} />
              <span>Search</span>
              <kbd className={styles.kbdHint}>Ctrl K</kbd>
            </button>

            <button
              type="button"
              className={styles.menuToggle}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            className={styles.mobileDrawer}
            aria-label="Mobile navigation"
          >
            <div className={`container ${styles.mobileNavList}`}>
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div>
              <strong className="font-display" style={{ fontSize: '1.2rem' }}>
                FinMap
              </strong>
              <p
                style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}
              >
                Understand the Indian stock market, one concept at a time. Structured beginner
                lessons, visual market maps, and safe educational tools.
              </p>
              <p style={{ margin: '0.6rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Progress saved locally in this browser: {completedCount}/{totalLessons} lessons
                completed
                {!storageAvailable && ' (browser storage unavailable — session only)'}.
              </p>
            </div>

            <div>
              <strong
                style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}
              >
                Curriculum & Explore
              </strong>
              <ul className={styles.footerLinks}>
                <li>
                  <Link to="/learn">6-Stage Learning Path (15 Modules)</Link>
                </li>
                <li>
                  <Link to="/explore/market-ecosystem">Indian Market Ecosystem</Link>
                </li>
                <li>
                  <Link to="/explore/order-flow">Order & Settlement Flow (T+1)</Link>
                </li>
                <li>
                  <Link to="/explore/candlesticks">Candlestick Explorer (Sample)</Link>
                </li>
              </ul>
            </div>

            <div>
              <strong
                style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}
              >
                Practice & Revision
              </strong>
              <ul className={styles.footerLinks}>
                <li>
                  <Link to="/tools/sip-calculator">SIP & Compound Calculators</Link>
                </li>
                <li>
                  <Link to="/tools/ipo-simulator">IPO Application Simulator</Link>
                </li>
                <li>
                  <Link to="/tools/virtual-trading">Virtual Trading Practice (Fictional)</Link>
                </li>
                <li>
                  <Link to="/glossary">A–Z Financial Glossary</Link>
                </li>
                <li>
                  <Link to="/quiz">Topic Quizzes & Flashcards</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.disclaimerBox}>
            <span>
              <strong>Educational Disclaimer:</strong> FinMap provides general financial education
              for Indian beginners. It is not a SEBI-registered investment adviser, stockbroker, or
              trading terminal, and does not issue buy/sell recommendations or tax/legal advice.
            </span>
            <span>
              Calculator outputs, charts, and simulations are illustrative only and never guarantee
              returns or IPO allotment. Local browser progress stays on this device/browser profile
              and does not sync across devices.
            </span>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              © 2026 FinMap. All rights reserved.
            </span>
          </div>
        </div>
      </footer>

      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
