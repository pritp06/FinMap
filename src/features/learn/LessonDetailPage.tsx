import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ALL_LESSONS, getLessonById } from '../../content/lessons';
import { getModuleById } from '../../content/modules';
import { getGlossaryTermById } from '../../content/glossary';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { LessonSectionRenderer } from '../../components/learning/LessonSectionRenderer';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Learn.module.css';

export function LessonDetailPage() {
  const { lessonId } = useParams();
  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const mod = lesson ? getModuleById(lesson.moduleId) : undefined;
  const { isLessonCompleted, toggleLessonComplete, markLessonVisited } = useLearningProgress();

  useDocumentTitle(lesson ? lesson.title : 'Lesson Not Found');

  useEffect(() => {
    if (lesson) {
      markLessonVisited(lesson.id, lesson.title);
    }
  }, [lesson, markLessonVisited]);

  if (!lesson || !mod) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <h1>Lesson not found</h1>
        <p>We couldn’t find that lesson. Explore the curriculum to choose a valid topic.</p>
        <Link to="/learn" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
          Back to Learn
        </Link>
      </div>
    );
  }

  const currentIdx = ALL_LESSONS.findIndex((item) => item.id === lesson.id);
  const prevLesson = currentIdx > 0 ? ALL_LESSONS[currentIdx - 1] : undefined;
  const nextLesson =
    currentIdx >= 0 && currentIdx < ALL_LESSONS.length - 1
      ? ALL_LESSONS[currentIdx + 1]
      : undefined;

  const completed = isLessonCompleted(lesson.id);

  return (
    <article className={`container ${styles.lessonLayout}`}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/learn/${mod.id}`}>
          Module {mod.number}: {mod.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span>Lesson</span>
      </nav>

      <header className="reading-column">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            flexWrap: 'wrap',
            marginBottom: '0.6rem',
          }}
        >
          <DataStatusBadge
            status={completed ? 'success' : 'neutral'}
            label={completed ? 'Completed' : `${lesson.readingTimeMinutes} min read`}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Module {mod.number} · {mod.title}
          </span>
        </div>

        <h1 style={{ margin: 0 }}>{lesson.title}</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          {lesson.summary}
        </p>

        {lesson.lastReviewed && (
          <div style={{ marginTop: '1rem' }}>
            <EducationalNotice
              tone="amber"
              title={`Date-Stamped Regulatory Note (Reviewed ${lesson.lastReviewed})`}
            >
              {lesson.reviewNote}
            </EducationalNotice>
          </div>
        )}
      </header>

      <div className="reading-column">
        {lesson.sections.map((section) => (
          <LessonSectionRenderer key={section.id} section={section} />
        ))}

        {/* Completion action */}
        <div
          style={{
            marginTop: '2.5rem',
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <strong>
              {completed ? 'Lesson marked complete' : 'Finished reading this lesson?'}
            </strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Progress saves locally in this browser.
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggleLessonComplete(lesson.id)}
            className={`${uiStyles.button} ${
              completed ? uiStyles.buttonSecondary : uiStyles.buttonPrimary
            }`}
          >
            <Icon name="check" size={16} />
            <span>{completed ? 'Completed (Click to undo)' : 'Mark lesson complete'}</span>
          </button>
        </div>

        {/* Linked Glossary Terms & Related Lessons */}
        {(lesson.glossaryTermIds.length > 0 || lesson.relatedLessonIds.length > 0) && (
          <aside style={{ marginTop: '2.25rem' }} aria-label="Related glossary terms and lessons">
            {lesson.glossaryTermIds.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <strong
                  style={{
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  Key Terms in This Lesson
                </strong>
                <div
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}
                >
                  {lesson.glossaryTermIds.map((termId) => {
                    const term = getGlossaryTermById(termId);
                    if (!term) return null;
                    return (
                      <Link
                        key={term.id}
                        to={`/glossary/${term.id}`}
                        className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}
                      >
                        {term.term}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {lesson.relatedLessonIds.length > 0 && (
              <div>
                <strong
                  style={{
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  Related Lessons
                </strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1.1rem' }}>
                  {lesson.relatedLessonIds.map((relId) => {
                    const rel = getLessonById(relId);
                    if (!rel) return null;
                    return (
                      <li key={rel.id} style={{ marginBottom: '0.3rem' }}>
                        <Link to={`/lesson/${rel.id}`}>{rel.title}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </aside>
        )}

        <hr className="editorial-rule" />

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Lesson navigation"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {prevLesson ? (
            <Link
              to={`/lesson/${prevLesson.id}`}
              className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
            >
              <Icon name="arrow-left" size={16} />
              <span>Previous: {prevLesson.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextLesson ? (
            <Link
              to={`/lesson/${nextLesson.id}`}
              className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
            >
              <span>Next: {nextLesson.title}</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          ) : (
            <Link to="/quiz" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
              <span>Review Quizzes & Flashcards</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
