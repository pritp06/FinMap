import { Link } from 'react-router-dom';
import { TOPIC_QUIZZES } from '../../content/quizzes';
import { LEARNING_STAGES } from '../../content/stages';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';

export function QuizLandingPage() {
  useDocumentTitle('Quiz & Flashcard Revision');
  const { progress } = useLearningProgress();

  const completedCount = progress.completedQuizIds.length;

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <header className="reading-column">
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          Active Recall & Explanations · {completedCount}/{TOPIC_QUIZZES.length} Completed
        </p>
        <h1 style={{ margin: 0 }}>Topic Quizzes & Flashcard Revision</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Test your understanding across all 15 curriculum modules. Every question gives an
          explanation—never just a number—and every topic includes flip-style flashcards.
        </p>
      </header>

      <div style={{ marginTop: '2.25rem', display: 'grid', gap: '2rem' }}>
        {LEARNING_STAGES.map((stage) => {
          const quizzes = TOPIC_QUIZZES.filter((q) => q.stageId === stage.id);
          return (
            <section key={stage.id}>
              <p className="eyebrow" style={{ margin: '0 0 0.25rem' }}>
                Stage {stage.number}
              </p>
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.45rem' }}>{stage.title}</h2>
              <div
                style={{
                  display: 'grid',
                  gap: '1rem',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))',
                }}
              >
                {quizzes.map((quiz) => {
                  const summary = progress.quizResults[quiz.id];
                  return (
                    <article
                      key={quiz.id}
                      style={{
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-elevated)',
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem',
                      }}
                    >
                      <div
                        style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}
                      >
                        <DataStatusBadge
                          status={summary ? 'success' : 'neutral'}
                          label={
                            summary
                              ? `Last score: ${summary.score}/${summary.total}`
                              : `${quiz.questions.length} Qs · ${quiz.flashcards.length} Cards`
                          }
                        />
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.18rem' }}>{quiz.title}</h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.88rem',
                          color: 'var(--text-secondary)',
                          flex: 1,
                        }}
                      >
                        {quiz.description}
                      </p>
                      <div>
                        <Link
                          to={`/quiz/${quiz.id}`}
                          className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
                        >
                          <span>Start quiz & flashcards</span>
                          <Icon name="arrow-right" size={15} />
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
