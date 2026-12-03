import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchFinMap } from '../../lib/search/globalSearch';
import { Icon } from '../common/Icon';
import styles from './Shell.module.css';

const SUGGESTIONS = ['SEBI', 'NSDL', 'IPO', 'SIP', 'Candlestick', 'Demat', 'Nifty 50', 'P/E'];

export function GlobalSearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const results = searchFinMap(query);

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Search FinMap lessons, glossary, and tools"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.modalPanel}>
        <div className={styles.modalSearchRow}>
          <Icon name="search" size={18} />
          <label htmlFor="finmap-global-search" className="sr-only">
            Search lessons, glossary terms, tools, and quizzes
          </label>
          <input
            ref={inputRef}
            id="finmap-global-search"
            type="search"
            className={styles.modalInput}
            placeholder="Search lessons, glossary terms, or tools (e.g., Demat, SIP, SEBI)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
              borderRadius: '4px',
              padding: '0.25rem 0.5rem',
              cursor: 'pointer',
              fontSize: '0.75rem',
            }}
          >
            Esc
          </button>
        </div>

        <div className={styles.modalResults}>
          {query.trim() === '' ? (
            <div style={{ padding: '0.75rem 1rem' }}>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Educational search across curriculum, A–Z glossary, and tools (never gives stock
                recommendations):
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    style={{
                      border: '1px solid var(--border-subtle)',
                      background: 'var(--bg-surface)',
                      borderRadius: '999px',
                      padding: '0.28rem 0.7rem',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p style={{ padding: '1.25rem 1rem', margin: 0, color: 'var(--text-muted)' }}>
              No matching lessons, glossary terms, or tools found for &ldquo;{query}&rdquo;. Try
              searching terms like <strong>NSDL</strong>, <strong>IPO</strong>, <strong>SIP</strong>
              , or <strong>SEBI</strong>.
            </p>
          ) : (
            results.map((item) => (
              <Link key={item.id} to={item.route} className={styles.resultItem} onClick={onClose}>
                <div className={styles.resultTop}>
                  <span className={styles.resultTitle}>{item.title}</span>
                  <span className={styles.resultKind}>{item.kind}</span>
                </div>
                <div className={styles.resultSub}>{item.subtitle}</div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
