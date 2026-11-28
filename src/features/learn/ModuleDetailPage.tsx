import { Link, useParams } from 'react-router-dom';
import { getModuleById } from '../../content/modules';
import { getStageById } from '../../content/stages';
import { getLessonsByModule } from '../../content/lessons';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Learn.module.css';

export function ModuleDetailPage() {
  const { moduleId } = useParams();
  const mod = moduleId ? getModuleById(moduleId) : undefined;
  const stage = mod ? getStageById(mod.stageId) : undefined;
  const lessons = mod ? getLessonsByModule(mod.id) : [];
  const { isLessonCompleted } = useLearningProgress();

  useDocumentTitle(mod ? `Module ${mod.number}: ${mod.title}` : 'Module Not Found');

  if (!mod) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <h1>Module not found</h1>
        <p>The module you requested does not exist in the FinMap curriculum.</p>
        <Link to="/learn" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
          Back to Curriculum
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        {stage && (
          <>
            <Link to={`/learn?stage=${stage.id}`}>Stage {stage.number}</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span>Module {mod.number}</span>
      </nav>

      <header className="reading-column">
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          Stage {stage?.number} · Module {mod.number} · ~{mod.estimatedMinutes} min
        </p>
        <h1 style={{ margin: 0 }}>{mod.title}</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          {mod.description}
        </p>

        <div style={{ marginTop: '1.5rem' }}>
          <strong style={{ fontSize: '0.9rem' }}>What you will learn:</strong>
          <ul
            style={{ marginTop: '0.5rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}
          >
            {mod.outcomes.map((outcome) => (
              <li key={outcome} style={{ marginBottom: '0.35rem' }}>
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <hr className="editorial-rule" />

      <section aria-labelledby="module-lessons-heading">
        <h2 id="module-lessons-heading" style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
          Lessons in This Module
        </h2>

        <div className={styles.moduleRows}>
          {lessons.map((lesson, idx) => {
            const done = isLessonCompleted(lesson.id);
            return (
              <article key={lesson.id} className={styles.moduleItem}>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '0.3rem',
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                    >
                      LESSON {idx + 1}
                    </span>
                    <DataStatusBadge
                      status={done ? 'success' : 'neutral'}
                      label={done ? 'Completed' : `${lesson.readingTimeMinutes} min read`}
                    />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{lesson.title}</h3>
                  <p
                    style={{
                      margin: '0.35rem 0 0',
                      fontSize: '0.92rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {lesson.summary}
                  </p>
                </div>

                <Link
                  to={`/lesson/${lesson.id}`}
                  className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
                >
                  <span>{done ? 'Review lesson' : 'Read lesson'}</span>
                  <Icon name="arrow-right" size={15} />
                </Link>
              </article>
            );
          })}
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link
            to={`/quiz/${mod.quizId}`}
            className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
          >
            <Icon name="quiz" size={16} />
            <span>Take Module {mod.number} Quiz & Flashcards</span>
          </Link>
          <Link to="/learn" className={`${uiStyles.button} ${uiStyles.buttonGhost}`}>
            <Icon name="arrow-left" size={16} />
            <span>Back to all 15 modules</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
