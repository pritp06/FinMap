import { useSearchParams, Link } from 'react-router-dom';
import { LEARNING_STAGES } from '../../content/stages';
import { getModulesByStage } from '../../content/modules';
import { ALL_LESSONS, getLessonsByModule } from '../../content/lessons';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Learn.module.css';

export function LearnPage() {
  useDocumentTitle('Learn — 6-Stage Curriculum');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeStage = searchParams.get('stage') ?? 'all';
  const { progress, storageAvailable, wasRecovered, isLessonCompleted, resetAllProgress } =
    useLearningProgress();

  const totalLessons = ALL_LESSONS.length;
  const completedCount = progress.completedLessonIds.length;
  const completionPct = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

  const visibleStages =
    activeStage === 'all'
      ? LEARNING_STAGES
      : LEARNING_STAGES.filter((stage) => stage.id === activeStage);

  return (
    <div>
      <section className={styles.pageTop}>
        <div className="container">
          <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
            Guided Learning Path · 6 Stages · 15 Modules
          </p>
          <h1 style={{ margin: 0 }}>Indian Stock Market Curriculum</h1>
          <p className="lead reading-column" style={{ marginTop: '0.75rem' }}>
            Follow the sequence from basic ownership and market institutions to mutual funds,
            analysis, taxation concepts, and investor safety—or jump straight to any module you want
            to revisit.
          </p>

          <div className={styles.progressSummary}>
            <div>
              <strong style={{ display: 'block' }}>
                Your Local Progress: {completedCount} of {totalLessons} lessons ({completionPct}%)
              </strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Saved automatically in this browser profile only (does not sync across devices).
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuenow={completionPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Overall curriculum completion"
              >
                <div className={styles.progressFill} style={{ width: `${completionPct}%` }} />
              </div>
              {completedCount > 0 && (
                <button
                  type="button"
                  className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                  onClick={resetAllProgress}
                >
                  Reset local progress
                </button>
              )}
            </div>
          </div>

          {!storageAvailable && (
            <div style={{ marginTop: '1rem' }}>
              <EducationalNotice tone="amber" title="Browser Storage Unavailable">
                Local storage appears blocked or unavailable in this browser session. Lessons and
                quizzes work normally, but progress will not persist after closing or refreshing the
                tab.
              </EducationalNotice>
            </div>
          )}

          {wasRecovered && (
            <div style={{ marginTop: '1rem' }}>
              <EducationalNotice tone="amber" title="Saved Progress Reset Safely">
                Earlier browser storage data could not be read cleanly, so FinMap started a fresh
                progress record without crashing.
              </EducationalNotice>
            </div>
          )}

          <div className={styles.filterBar} role="group" aria-label="Filter curriculum by stage">
            <button
              type="button"
              className={`${styles.filterPill} ${
                activeStage === 'all' ? styles.filterPillActive : ''
              }`}
              onClick={() => setSearchParams({})}
            >
              All 6 Stages (15 Modules)
            </button>
            {LEARNING_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className={`${styles.filterPill} ${
                  activeStage === stage.id ? styles.filterPillActive : ''
                }`}
                onClick={() => setSearchParams({ stage: stage.id })}
              >
                Stage {stage.number}: {stage.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        {visibleStages.map((stage) => {
          const modules = getModulesByStage(stage.id);
          return (
            <section key={stage.id} className={styles.stageBlock} aria-labelledby={stage.id}>
              <p className="eyebrow" style={{ margin: '0 0 0.25rem' }}>
                Stage {stage.number}
              </p>
              <h2 id={stage.id} style={{ margin: 0 }}>
                {stage.title}
              </h2>
              <p
                className="reading-column"
                style={{ color: 'var(--text-secondary)', marginTop: '0.4rem' }}
              >
                {stage.description}
              </p>

              <div className={styles.moduleRows}>
                {modules.map((mod) => {
                  const lessons = getLessonsByModule(mod.id);
                  const modDone = lessons.filter((l) => isLessonCompleted(l.id)).length;
                  const allDone = lessons.length > 0 && modDone === lessons.length;

                  return (
                    <article key={mod.id} className={styles.moduleItem}>
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            flexWrap: 'wrap',
                            marginBottom: '0.35rem',
                          }}
                        >
                          <span
                            className="font-mono"
                            style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                          >
                            MODULE {mod.number}
                          </span>
                          <DataStatusBadge
                            status={allDone ? 'success' : 'neutral'}
                            label={`${modDone}/${lessons.length} lessons`}
                          />
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            ~{mod.estimatedMinutes} min
                          </span>
                        </div>
                        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>
                          <Link
                            to={`/learn/${mod.id}`}
                            style={{ textDecoration: 'none', color: 'inherit' }}
                          >
                            {mod.title}
                          </Link>
                        </h3>
                        <p
                          style={{
                            margin: '0.35rem 0 0',
                            fontSize: '0.92rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {mod.description}
                        </p>
                      </div>

                      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <Link
                          to={`/learn/${mod.id}`}
                          className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
                        >
                          <span>{modDone > 0 ? 'Continue module' : 'Open module'}</span>
                          <Icon name="arrow-right" size={15} />
                        </Link>
                        <Link
                          to={`/quiz/${mod.quizId}`}
                          className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                        >
                          <span>Module quiz</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
