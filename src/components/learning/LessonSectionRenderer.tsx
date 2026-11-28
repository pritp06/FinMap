import { useState } from 'react';
import type { LessonSection } from '../../types';
import { DataStatusBadge, EducationalNotice } from '../common/DataStatusBadge';
import styles from '../../features/learn/Learn.module.css';

export function LessonSectionRenderer({ section }: { section: LessonSection }) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  switch (section.type) {
    case 'definition':
      return (
        <section className={styles.lessonSection} aria-label={`Definition of ${section.term}`}>
          <div className={styles.definitionBox}>
            <p className="eyebrow" style={{ margin: '0 0 0.25rem' }}>
              Plain-English Definition
            </p>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.35rem' }}>{section.term}</h2>
            <p style={{ margin: '0 0 0.65rem' }}>{section.summary}</p>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              <strong>Everyday analogy:</strong> {section.everyday}
            </p>
          </div>
        </section>
      );

    case 'text':
      return (
        <section className={styles.lessonSection}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
          {section.bullets && (
            <ul style={{ paddingLeft: '1.25rem' }}>
              {section.bullets.map((b, idx) => (
                <li key={idx} style={{ marginBottom: '0.45rem' }}>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </section>
      );

    case 'example':
      return (
        <section className={styles.lessonSection}>
          <div className={styles.exampleBox}>
            <div style={{ marginBottom: '0.5rem' }}>
              <DataStatusBadge status="sample" label={section.badge} />
            </div>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.35rem' }}>{section.heading}</h2>
            <p style={{ margin: '0 0 1rem' }}>{section.narrative}</p>
            <div className="table-scroll">
              <table className="data-table">
                <tbody>
                  {section.breakdown.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" style={{ width: '42%' }}>
                        {row.label}
                      </th>
                      <td className="tabular-nums">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      );

    case 'steps':
      return (
        <section className={styles.lessonSection}>
          <h2>{section.heading}</h2>
          <ol style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.85rem' }}>
            {section.steps.map((step) => (
              <li key={step.title}>
                <strong style={{ display: 'block', marginBottom: '0.2rem' }}>{step.title}</strong>
                <span style={{ color: 'var(--text-secondary)' }}>{step.detail}</span>
              </li>
            ))}
          </ol>
        </section>
      );

    case 'diagram':
      return (
        <section className={styles.lessonSection}>
          <h2>{section.heading}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{section.caption}</p>
          <div className={styles.diagramGrid}>
            {section.nodes.map((node) => (
              <div key={node.label} className={styles.diagramNode}>
                <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>
                  {node.role}
                </div>
                <strong style={{ display: 'block', marginBottom: '0.35rem' }}>{node.label}</strong>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      );

    case 'comparison':
      return (
        <section className={styles.lessonSection}>
          <h2>{section.heading}</h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Aspect</th>
                  <th scope="col">{section.leftLabel}</th>
                  <th scope="col">{section.rightLabel}</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row) => (
                  <tr key={row.dimension}>
                    <th scope="row">{row.dimension}</th>
                    <td>{row.left}</td>
                    <td>{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );

    case 'callout':
      return (
        <section className={styles.lessonSection}>
          <EducationalNotice
            tone={
              section.variant === 'caution'
                ? 'rust'
                : section.variant === 'misconception'
                  ? 'amber'
                  : 'neutral'
            }
            title={section.heading}
          >
            <p style={{ margin: 0 }}>{section.body}</p>
            {section.items && (
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.2rem' }}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </EducationalNotice>
        </section>
      );

    case 'takeaways':
      return (
        <section className={styles.lessonSection}>
          <h2>{section.heading}</h2>
          <ul style={{ paddingLeft: '1.25rem' }}>
            {section.items.map((item) => (
              <li key={item} style={{ marginBottom: '0.4rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      );

    case 'quiz': {
      const q = section.question;
      const isCorrect = submitted && selectedOption === q.correctIndex;
      return (
        <section className={styles.lessonSection}>
          <div className={styles.quizBox}>
            <p className="eyebrow" style={{ margin: '0 0 0.35rem' }}>
              {section.heading}
            </p>
            <p style={{ fontWeight: 600, margin: '0 0 0.85rem' }}>{q.prompt}</p>
            <div style={{ display: 'grid', gap: '0.5rem' }} role="radiogroup" aria-label={q.prompt}>
              {q.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={selectedOption === idx}
                  className={`${styles.quizOption} ${
                    selectedOption === idx ? styles.quizOptionSelected : ''
                  }`}
                  onClick={() => {
                    setSelectedOption(idx);
                    setSubmitted(false);
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div
              style={{ marginTop: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={() => setSubmitted(true)}
                style={{
                  background:
                    selectedOption === null ? 'var(--bg-surface-strong)' : 'var(--brand-primary)',
                  color: selectedOption === null ? 'var(--text-muted)' : 'var(--text-inverse)',
                  border: 0,
                  borderRadius: '4px',
                  padding: '0.55rem 1rem',
                  fontWeight: 600,
                  cursor: selectedOption === null ? 'not-allowed' : 'pointer',
                }}
              >
                Check answer
              </button>
            </div>

            {submitted && (
              <div
                role="status"
                style={{
                  marginTop: '0.9rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  background: isCorrect ? 'var(--brand-primary-soft)' : 'var(--accent-rust-soft)',
                  border: `1px solid ${
                    isCorrect ? 'var(--brand-primary-border)' : 'var(--accent-rust-border)'
                  }`,
                }}
              >
                <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
                  {isCorrect ? '✓ Correct!' : '✗ Not quite — let’s review:'}
                </strong>
                <span style={{ fontSize: '0.9rem' }}>{q.explanation}</span>
              </div>
            )}
          </div>
        </section>
      );
    }
  }
}
