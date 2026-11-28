import { LEARNING_MODULES } from './modules';

export const TOTAL_STAGE_COUNT = 6;
export const TOTAL_MODULE_COUNT = LEARNING_MODULES.length;
export const TOTAL_LESSON_COUNT = LEARNING_MODULES.reduce(
  (sum, mod) => sum + mod.lessonIds.length,
  0,
);
export const TOTAL_GLOSSARY_COUNT = 63;
