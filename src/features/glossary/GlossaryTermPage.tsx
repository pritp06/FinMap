import { Link, useParams } from 'react-router-dom';
import { getGlossaryTermById } from '../../content/glossary';
import { getLessonById } from '../../content/lessons';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge } from '../../components/common/DataStatusBadge';
import uiStyles from '../../components/common/ui.module.css';

export function GlossaryTermPage() {
  const { termId } = useParams();
  const term = termId ? getGlossaryTermById(termId) : undefined;
  useDocumentTitle(term ? `${term.term} — Glossary` : 'Term Not Found');

  if (!term) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <h1>Glossary term not found</h1>
        <Link to="/glossary" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
          Back to Glossary
        </Link>
      </div>
    );
  }

  return (
    <article className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/glossary" style={{ fontSize: '0.85rem' }}>
        ← Back to Glossary A–Z
      </Link>

      <div className="reading-column" style={{ marginTop: '1.25rem' }}>
        <DataStatusBadge status="neutral" label={term.category} />
        <h1 style={{ margin: '0.6rem 0 0' }}>{term.term}</h1>
        <p className="lead" style={{ marginTop: '0.85rem' }}>
          {term.definition}
        </p>

        <div
          style={{
            marginTop: '1.5rem',
            padding: '1.15rem 1.25rem',
            background: 'var(--bg-surface)',
            borderLeft: '3px solid var(--brand-primary)',
            borderRadius: '0 var(--radius-md) var(--radius-md) 0',
          }}
        >
          <strong style={{ display: 'block', marginBottom: '0.3rem' }}>Everyday Example</strong>
          <span>{term.everydayExample}</span>
        </div>

        {term.relatedLessonIds.length > 0 && (
          <section style={{ marginTop: '2rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>Related Lessons</h2>
            <ul style={{ paddingLeft: '1.2rem' }}>
              {term.relatedLessonIds.map((lId) => {
                const lesson = getLessonById(lId);
                if (!lesson) return null;
                return (
                  <li key={lesson.id} style={{ marginBottom: '0.35rem' }}>
                    <Link to={`/lesson/${lesson.id}`}>{lesson.title}</Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {term.relatedTermIds.length > 0 && (
          <section style={{ marginTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>Related Terms</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {term.relatedTermIds.map((relId) => {
                const rel = getGlossaryTermById(relId);
                if (!rel) return null;
                return (
                  <Link
                    key={rel.id}
                    to={`/glossary/${rel.id}`}
                    className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.84rem' }}
                  >
                    {rel.term}
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
