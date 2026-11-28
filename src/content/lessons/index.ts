import type { Lesson } from '../../types';
import { STAGE_1_LESSONS } from './stage1Lessons';
import { STAGE_2_LESSONS } from './stage2Lessons';
import { STAGE_3_LESSONS } from './stage3Lessons';
import { STAGE_4_TO_6_LESSONS } from './stage4to6Lessons';

export const ALL_LESSONS: Lesson[] = [
  ...STAGE_1_LESSONS,
  ...STAGE_2_LESSONS,
  ...STAGE_3_LESSONS,
  ...STAGE_4_TO_6_LESSONS,
];

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === lessonId);
}

export function getLessonsByModule(moduleId: string): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.moduleId === moduleId);
}
