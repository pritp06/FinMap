import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GLOSSARY_TERMS } from '../../content/glossary';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function GlossaryPage() {
  useDocumentTitle('Glossary — A–Z Financial Terms');
  const [query, setQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const item of GLOSSARY_TERMS) {
      const first = item.term.charAt(0).toUpperCase();
      set.add(first);
    }
    return set;
  }, []);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesLetter =
        selectedLetter === 'ALL' || item.term.charAt(0).toUpperCase() === selectedLetter;
      if (!matchesLetter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        (item.shortName?.toLowerCase().includes(q) ?? false) ||
        item.definition.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, selectedLetter]);

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <header className="reading-column">
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          A–Z Indian Market Dictionary · {GLOSSARY_TERMS.length} Terms
        </p>
        <h1 style={{ margin: 0 }}>Financial Glossary</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Look up unfamiliar acronyms and market jargon in plain English, with everyday analogies
          and links back to the lessons where they appear.
        </p>

        <div style={{ marginTop: '1.25rem', position: 'relative' }}>
          <label htmlFor="glossary-search" className="sr-only">
            Search glossary terms
          </label>
          <input
            id="glossary-search"
            type="search"
            placeholder="Filter terms (e.g., NSDL, ASBA, Expense Ratio, P/E)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 2.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-elevated)',
              fontSize: '1rem',
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          >
            <Icon name="search" size={18} />
          </span>
        </div>
      </header>

      {/* A-Z filter bar */}
      <nav
        aria-label="Browse glossary alphabetically"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.35rem',
          marginBlock: '1.5rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <button
          type="button"
          onClick={() => setSelectedLetter('ALL')}
          style={{
            minHeight: '2.5rem',
            padding: '0.4rem 0.85rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: selectedLetter === 'ALL' ? 'var(--brand-primary)' : 'var(--bg-elevated)',
            color: selectedLetter === 'ALL' ? 'var(--text-inverse)' : 'var(--text-primary)',
            fontWeight: 600,
            fontSize: '0.82rem',
            cursor: 'pointer',
          }}
        >
          All
        </button>
        {ALPHABET.map((letter) => {
          const hasTerms = availableLetters.has(letter);
          const isActive = selectedLetter === letter;
          return (
            <button
              key={letter}
              type="button"
              disabled={!hasTerms}
              onClick={() => setSelectedLetter(letter)}
              style={{
                minWidth: '2.5rem',
                minHeight: '2.5rem',
                padding: '0.4rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                background: isActive
                  ? 'var(--brand-primary)'
                  : hasTerms
                    ? 'var(--bg-elevated)'
                    : 'transparent',
                color: isActive
                  ? 'var(--text-inverse)'
                  : hasTerms
                    ? 'var(--text-primary)'
                    : 'var(--text-muted)',
                opacity: hasTerms ? 1 : 0.45,
                fontWeight: 600,
                fontSize: '0.82rem',
                cursor: hasTerms ? 'pointer' : 'not-allowed',
              }}
            >
              {letter}
            </button>
          );
        })}
      </nav>

      {filteredTerms.length === 0 ? (
        <div>
          <p style={{ color: 'var(--text-muted)' }}>
            No glossary terms match &ldquo;{query}&rdquo;. Try clearing the letter filter or
            searching a shorter keyword.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedLetter('ALL');
            }}
            style={{
              minHeight: '2.75rem',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-elevated)',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-elevated)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.45rem',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                  <Link
                    to={`/glossary/${item.id}`}
                    style={{ textDecoration: 'none', color: 'var(--text-primary)' }}
                  >
                    {item.term}
                  </Link>
                </h2>
                <DataStatusBadge status="neutral" label={item.category} />
              </div>
              <p style={{ margin: '0 0 0.5rem', color: 'var(--text-secondary)' }}>
                {item.definition}
              </p>
              <Link to={`/glossary/${item.id}`} style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                View example & related lessons →
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
