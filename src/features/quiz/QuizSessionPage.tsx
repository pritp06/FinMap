import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getQuizById } from '../../content/quizzes';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge } from '../../components/common/DataStatusBadge';
import { Icon } from '../../components/common/Icon';
import uiStyles from '../../components/common/ui.module.css';
import learnStyles from '../learn/Learn.module.css';

export function QuizSessionPage() {
  const { quizId } = useParams();
  const quiz = quizId ? getQuizById(quizId) : undefined;
  const { recordQuizAttempt } = useLearningProgress();

  const [mode, setMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useDocumentTitle(quiz ? `${quiz.title} Quiz` : 'Quiz Not Found');

  if (!quiz) {
    return (
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <h1>Quiz not found</h1>
        <Link to="/quiz" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
          Back to Quizzes
        </Link>
      </div>
    );
  }

  const allAnswered = quiz.questions.every((q) => answers[q.id] !== undefined);
  const score = quiz.questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0,
  );
  const missedQuestions = quiz.questions.filter((q) => answers[q.id] !== q.correctIndex);

  function handleSubmitQuiz() {
    if (!quiz) return;
    setSubmitted(true);
    recordQuizAttempt({
      quizId: quiz.id,
      score,
      total: quiz.questions.length,
      missedQuestionIds: missedQuestions.map((m) => m.id),
      completedAt: new Date().toISOString(),
    });
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
  }

  const activeCard = quiz.flashcards[cardIndex];

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/quiz" style={{ fontSize: '0.85rem' }}>
        ← Back to all quizzes
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <p className="eyebrow" style={{ margin: '0 0 0.4rem' }}>
          Module Revision
        </p>
        <h1 style={{ margin: 0 }}>{quiz.title}</h1>
        <p className="lead" style={{ marginTop: '0.6rem' }}>
          {quiz.description}
        </p>

        <div
          role="tablist"
          aria-label="Revision mode"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            className={`${uiStyles.button} ${
              mode === 'quiz' ? uiStyles.buttonPrimary : uiStyles.buttonSecondary
            }`}
            onClick={() => setMode('quiz')}
          >
            Topic Quiz ({quiz.questions.length} Qs)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'flashcards'}
            className={`${uiStyles.button} ${
              mode === 'flashcards' ? uiStyles.buttonPrimary : uiStyles.buttonSecondary
            }`}
            onClick={() => setMode('flashcards')}
          >
            Flashcards ({quiz.flashcards.length})
          </button>
        </div>
      </header>

      {mode === 'quiz' ? (
        <div
          className="reading-column"
          style={{ marginTop: '2rem', display: 'grid', gap: '1.5rem' }}
        >
          {submitted && (
            <div
              role="status"
              style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <DataStatusBadge
                status={score === quiz.questions.length ? 'success' : 'neutral'}
                label={`Score: ${score} / ${quiz.questions.length}`}
              />
              <h2 style={{ margin: '0.6rem 0 0.35rem', fontSize: '1.35rem' }}>
                {score === quiz.questions.length
                  ? 'Excellent mastery of this module!'
                  : 'Review the explanations below for any missed concepts'}
              </h2>
              {missedQuestions.length > 0 && (
                <p
                  style={{
                    margin: '0 0 0.75rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Concepts to revisit: {missedQuestions.map((m) => m.conceptRef).join(' · ')}
                </p>
              )}
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleRetry}
                  className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                >
                  <Icon name="refresh" size={15} />
                  <span>Retake quiz</span>
                </button>
                <Link
                  to={`/learn/${quiz.moduleId}`}
                  className={`${uiStyles.button} ${uiStyles.buttonGhost}`}
                >
                  <span>Revisit module lessons</span>
                </Link>
              </div>
            </div>
          )}

          {quiz.questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <section key={q.id} className={learnStyles.quizBox}>
                <div
                  className="font-mono"
                  style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}
                >
                  QUESTION {qIdx + 1} · {q.conceptRef}
                </div>
                <p style={{ fontWeight: 600, margin: '0.35rem 0 0.9rem' }}>{q.prompt}</p>

                <div
                  style={{ display: 'grid', gap: '0.5rem' }}
                  role="radiogroup"
                  aria-label={q.prompt}
                >
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={chosen === oIdx}
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`${learnStyles.quizOption} ${
                        chosen === oIdx ? learnStyles.quizOptionSelected : ''
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {submitted && (
                  <div
                    style={{
                      marginTop: '0.9rem',
                      padding: '0.85rem 1rem',
                      borderRadius: '6px',
                      background: isCorrect
                        ? 'var(--brand-primary-soft)'
                        : 'var(--accent-rust-soft)',
                    }}
                  >
                    <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
                      {isCorrect ? '✓ Correct' : `✗ Correct answer: ${q.options[q.correctIndex]}`}
                    </strong>
                    <span style={{ fontSize: '0.9rem' }}>{q.explanation}</span>
                  </div>
                )}
              </section>
            );
          })}

          {!submitted && (
            <div>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmitQuiz}
                className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
                style={{ opacity: allAnswered ? 1 : 0.55 }}
              >
                Submit & View Explanations
              </button>
              {!allAnswered && (
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                  Answer all {quiz.questions.length} questions to see full explanations and record
                  your score locally.
                </p>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="reading-column" style={{ marginTop: '2rem' }}>
          {activeCard ? (
            <div>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                aria-pressed={flipped}
                style={{
                  width: '100%',
                  minHeight: '14rem',
                  padding: '2rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-strong)',
                  background: flipped ? 'var(--brand-primary-soft)' : 'var(--bg-elevated)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <span className="eyebrow">
                  Card {cardIndex + 1} of {quiz.flashcards.length} ·{' '}
                  {flipped ? 'Answer' : 'Prompt (Click or press Enter to flip)'}
                </span>
                <span
                  className={flipped ? '' : 'font-display'}
                  style={{ fontSize: flipped ? '1.05rem' : '1.4rem', marginBlock: '1rem' }}
                >
                  {flipped ? activeCard.back : activeCard.front}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {flipped ? 'Click to return to prompt' : 'Flip card'}
                </span>
              </button>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '1rem',
                  gap: '0.75rem',
                }}
              >
                <button
                  type="button"
                  disabled={cardIndex === 0}
                  onClick={() => {
                    setCardIndex((i) => Math.max(0, i - 1));
                    setFlipped(false);
                  }}
                  className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                >
                  <Icon name="arrow-left" size={15} />
                  <span>Previous card</span>
                </button>
                <button
                  type="button"
                  disabled={cardIndex === quiz.flashcards.length - 1}
                  onClick={() => {
                    setCardIndex((i) => Math.min(quiz.flashcards.length - 1, i + 1));
                    setFlipped(false);
                  }}
                  className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}
                >
                  <span>Next card</span>
                  <Icon name="arrow-right" size={15} />
                </button>
              </div>
            </div>
          ) : (
            <p>No flashcards available for this topic.</p>
          )}
        </div>
      )}
    </div>
  );
}
