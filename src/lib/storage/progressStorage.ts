import type { LearningProgress, QuizAttemptSummary } from '../../types';

export const PROGRESS_STORAGE_KEY = 'finmap_learning_progress_v1';
export const CURRENT_SCHEMA_VERSION = 1;

export function createDefaultProgress(): LearningProgress {
  return {
    completedLessonIds: [],
    completedQuizIds: [],
    quizResults: {},
    lastVisitedLessonId: null,
    lastVisitedLessonTitle: null,
    updatedAt: new Date().toISOString(),
    schemaVersion: CURRENT_SCHEMA_VERSION,
  };
}

function isStringArray(val: unknown): val is string[] {
  return Array.isArray(val) && val.every((item) => typeof item === 'string');
}

function isQuizSummary(val: unknown): val is QuizAttemptSummary {
  if (typeof val !== 'object' || val === null) {
    return false;
  }
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.quizId === 'string' &&
    typeof obj.score === 'number' &&
    Number.isFinite(obj.score) &&
    typeof obj.total === 'number' &&
    Number.isFinite(obj.total) &&
    isStringArray(obj.missedQuestionIds) &&
    typeof obj.completedAt === 'string'
  );
}

/**
 * Validates and migrates parsed storage data so malformed JSON or altered schemas
 * never crash the application.
 */
export function parseStoredProgress(raw: string | null): {
  progress: LearningProgress;
  wasRecovered: boolean;
} {
  if (!raw) {
    return { progress: createDefaultProgress(), wasRecovered: false };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return { progress: createDefaultProgress(), wasRecovered: true };
    }

    const record = parsed as Record<string, unknown>;
    if (record.schemaVersion !== CURRENT_SCHEMA_VERSION) {
      return { progress: createDefaultProgress(), wasRecovered: true };
    }

    const completedLessonIds = isStringArray(record.completedLessonIds)
      ? Array.from(new Set(record.completedLessonIds))
      : [];
    const completedQuizIds = isStringArray(record.completedQuizIds)
      ? Array.from(new Set(record.completedQuizIds))
      : [];

    const quizResults: Record<string, QuizAttemptSummary> = {};
    if (typeof record.quizResults === 'object' && record.quizResults !== null) {
      for (const [key, value] of Object.entries(record.quizResults as Record<string, unknown>)) {
        if (isQuizSummary(value)) {
          quizResults[key] = value;
        }
      }
    }

    const lastVisitedLessonId =
      typeof record.lastVisitedLessonId === 'string' ? record.lastVisitedLessonId : null;
    const lastVisitedLessonTitle =
      typeof record.lastVisitedLessonTitle === 'string' ? record.lastVisitedLessonTitle : null;
    const updatedAt =
      typeof record.updatedAt === 'string' ? record.updatedAt : new Date().toISOString();

    return {
      progress: {
        completedLessonIds,
        completedQuizIds,
        quizResults,
        lastVisitedLessonId,
        lastVisitedLessonTitle,
        updatedAt,
        schemaVersion: CURRENT_SCHEMA_VERSION,
      },
      wasRecovered: false,
    };
  } catch {
    return { progress: createDefaultProgress(), wasRecovered: true };
  }
}

export type StorageLoadResult = {
  progress: LearningProgress;
  storageAvailable: boolean;
  wasRecovered: boolean;
};

export function loadLearningProgress(
  storage: Storage | undefined = getBrowserStorage(),
): StorageLoadResult {
  if (!storage) {
    return {
      progress: createDefaultProgress(),
      storageAvailable: false,
      wasRecovered: false,
    };
  }

  try {
    const raw = storage.getItem(PROGRESS_STORAGE_KEY);
    const { progress, wasRecovered } = parseStoredProgress(raw);
    return {
      progress,
      storageAvailable: true,
      wasRecovered,
    };
  } catch {
    return {
      progress: createDefaultProgress(),
      storageAvailable: false,
      wasRecovered: false,
    };
  }
}

export function saveLearningProgress(
  progress: LearningProgress,
  storage: Storage | undefined = getBrowserStorage(),
): boolean {
  if (!storage) {
    return false;
  }

  try {
    const payload: LearningProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
      schemaVersion: CURRENT_SCHEMA_VERSION,
    };
    storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearLearningProgress(storage: Storage | undefined = getBrowserStorage()): boolean {
  if (!storage) {
    return false;
  }
  try {
    storage.removeItem(PROGRESS_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

function getBrowserStorage(): Storage | undefined {
  try {
    return typeof window !== 'undefined' ? window.localStorage : undefined;
  } catch {
    return undefined;
  }
}
