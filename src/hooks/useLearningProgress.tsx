import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { LearningProgress, QuizAttemptSummary } from '../types';
import {
  clearLearningProgress,
  createDefaultProgress,
  loadLearningProgress,
  saveLearningProgress,
} from '../lib/storage/progressStorage';

type LearningProgressContextValue = {
  progress: LearningProgress;
  storageAvailable: boolean;
  wasRecovered: boolean;
  isLessonCompleted: (lessonId: string) => boolean;
  toggleLessonComplete: (lessonId: string) => void;
  markLessonVisited: (lessonId: string, lessonTitle?: string) => void;
  recordQuizAttempt: (summary: QuizAttemptSummary) => void;
  resetAllProgress: () => void;
};

const LearningProgressContext = createContext<LearningProgressContextValue | null>(null);

export function LearningProgressProvider({ children }: { children: ReactNode }) {
  const [initialState] = useState(() => loadLearningProgress());
  const [progress, setProgress] = useState<LearningProgress>(initialState.progress);
  const [storageAvailable, setStorageAvailable] = useState<boolean>(initialState.storageAvailable);

  const persist = useCallback((next: LearningProgress) => {
    const saved = saveLearningProgress(next);
    if (!saved) {
      setStorageAvailable(false);
    }
  }, []);

  const isLessonCompleted = useCallback(
    (lessonId: string) => progress.completedLessonIds.includes(lessonId),
    [progress.completedLessonIds],
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      setProgress((prev) => {
        const exists = prev.completedLessonIds.includes(lessonId);
        const completedLessonIds = exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId];
        const next: LearningProgress = {
          ...prev,
          completedLessonIds,
          updatedAt: new Date().toISOString(),
        };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const markLessonVisited = useCallback(
    (lessonId: string, lessonTitle?: string) => {
      setProgress((prev) => {
        if (
          prev.lastVisitedLessonId === lessonId &&
          (!lessonTitle || prev.lastVisitedLessonTitle === lessonTitle)
        ) {
          return prev;
        }
        const next: LearningProgress = {
          ...prev,
          lastVisitedLessonId: lessonId,
          lastVisitedLessonTitle: lessonTitle ?? prev.lastVisitedLessonTitle ?? null,
          updatedAt: new Date().toISOString(),
        };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const recordQuizAttempt = useCallback(
    (summary: QuizAttemptSummary) => {
      setProgress((prev) => {
        const completedQuizIds = prev.completedQuizIds.includes(summary.quizId)
          ? prev.completedQuizIds
          : [...prev.completedQuizIds, summary.quizId];
        const next: LearningProgress = {
          ...prev,
          completedQuizIds,
          quizResults: {
            ...prev.quizResults,
            [summary.quizId]: summary,
          },
          updatedAt: new Date().toISOString(),
        };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const resetAllProgress = useCallback(() => {
    clearLearningProgress();
    const fresh = createDefaultProgress();
    setProgress(fresh);
  }, []);

  const value = useMemo<LearningProgressContextValue>(
    () => ({
      progress,
      storageAvailable,
      wasRecovered: initialState.wasRecovered,
      isLessonCompleted,
      toggleLessonComplete,
      markLessonVisited,
      recordQuizAttempt,
      resetAllProgress,
    }),
    [
      progress,
      storageAvailable,
      initialState.wasRecovered,
      isLessonCompleted,
      toggleLessonComplete,
      markLessonVisited,
      recordQuizAttempt,
      resetAllProgress,
    ],
  );

  return (
    <LearningProgressContext.Provider value={value}>{children}</LearningProgressContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLearningProgress(): LearningProgressContextValue {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error('useLearningProgress must be used inside LearningProgressProvider');
  }
  return ctx;
}
