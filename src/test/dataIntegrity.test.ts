import { describe, expect, it } from 'vitest';
import { LEARNING_STAGES } from '../content/stages';
import { LEARNING_MODULES } from '../content/modules';
import { ALL_LESSONS } from '../content/lessons';
import { GLOSSARY_TERMS } from '../content/glossary';
import { TOPIC_QUIZZES } from '../content/quizzes';
import {
  SAMPLE_CANDLESTICK_SERIES,
  SAMPLE_MARKET_HIGHLIGHTS,
  VIRTUAL_SAMPLE_INSTRUMENTS,
} from '../integrations/sample-data/marketSamples';

describe('Data & cross-reference integrity', () => {
  it('has unique IDs across stages, modules, lessons, glossary, and quizzes', () => {
    const checkUnique = (ids: string[], label: string) => {
      expect(new Set(ids).size, `Duplicate ID in ${label}`).toBe(ids.length);
    };

    checkUnique(
      LEARNING_STAGES.map((s) => s.id),
      'stages',
    );
    checkUnique(
      LEARNING_MODULES.map((m) => m.id),
      'modules',
    );
    checkUnique(
      ALL_LESSONS.map((l) => l.id),
      'lessons',
    );
    checkUnique(
      GLOSSARY_TERMS.map((g) => g.id),
      'glossary',
    );
    checkUnique(
      TOPIC_QUIZZES.map((q) => q.id),
      'quizzes',
    );
  });

  it('keeps stage -> module -> lesson -> quiz references 100% consistent', () => {
    const moduleIds = new Set(LEARNING_MODULES.map((m) => m.id));
    const lessonIds = new Set(ALL_LESSONS.map((l) => l.id));
    const quizIds = new Set(TOPIC_QUIZZES.map((q) => q.id));
    const stageIds = new Set(LEARNING_STAGES.map((s) => s.id));

    const stageModules = LEARNING_STAGES.flatMap((s) => s.moduleIds);
    expect(stageModules).toHaveLength(LEARNING_MODULES.length);
    for (const mId of stageModules) {
      expect(moduleIds.has(mId), `Missing module ${mId} referenced by stage`).toBe(true);
    }

    for (const mod of LEARNING_MODULES) {
      expect(stageIds.has(mod.stageId), `Invalid stageId on ${mod.id}`).toBe(true);
      expect(quizIds.has(mod.quizId), `Missing quiz ${mod.quizId} for ${mod.id}`).toBe(true);
      expect(mod.lessonIds.length).toBeGreaterThan(0);
      for (const lId of mod.lessonIds) {
        expect(lessonIds.has(lId), `Missing lesson ${lId} in ${mod.id}`).toBe(true);
      }
    }

    for (const lesson of ALL_LESSONS) {
      expect(moduleIds.has(lesson.moduleId), `Invalid moduleId on ${lesson.id}`).toBe(true);
    }
  });

  it('verifies all lesson and glossary cross-links resolve to real entries', () => {
    const lessonIds = new Set(ALL_LESSONS.map((l) => l.id));
    const glossaryIds = new Set(GLOSSARY_TERMS.map((g) => g.id));

    for (const lesson of ALL_LESSONS) {
      for (const rel of lesson.relatedLessonIds) {
        expect(lessonIds.has(rel), `Broken relatedLessonId "${rel}" in ${lesson.id}`).toBe(true);
      }
      for (const termId of lesson.glossaryTermIds) {
        expect(glossaryIds.has(termId), `Broken glossaryTermId "${termId}" in ${lesson.id}`).toBe(
          true,
        );
      }
    }

    for (const term of GLOSSARY_TERMS) {
      for (const lId of term.relatedLessonIds) {
        expect(lessonIds.has(lId), `Broken relatedLessonId "${lId}" in glossary ${term.id}`).toBe(
          true,
        );
      }
      for (const relTerm of term.relatedTermIds) {
        expect(
          glossaryIds.has(relTerm),
          `Broken relatedTermId "${relTerm}" in glossary ${term.id}`,
        ).toBe(true);
      }
    }
  });

  it('verifies every quiz question has a valid correctIndex and non-empty explanation', () => {
    for (const quiz of TOPIC_QUIZZES) {
      expect(quiz.questions.length).toBeGreaterThan(0);
      expect(quiz.flashcards.length).toBeGreaterThan(0);
      for (const q of quiz.questions) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanation.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('ensures sample and virtual datasets are explicitly labelled as fictional/sample', () => {
    expect(SAMPLE_CANDLESTICK_SERIES.companyName.toLowerCase()).toContain('sample');
    expect(SAMPLE_CANDLESTICK_SERIES.bars.length).toBeGreaterThanOrEqual(10);
    for (const bar of SAMPLE_CANDLESTICK_SERIES.bars) {
      expect(bar.high).toBeGreaterThanOrEqual(Math.max(bar.open, bar.close));
      expect(bar.low).toBeLessThanOrEqual(Math.min(bar.open, bar.close));
      expect(bar.volume).toBeGreaterThan(0);
    }

    for (const inst of VIRTUAL_SAMPLE_INSTRUMENTS) {
      expect(inst.symbol).toContain('SIM');
      expect(inst.samplePrice).toBeGreaterThan(0);
    }

    for (const hl of SAMPLE_MARKET_HIGHLIGHTS) {
      expect(hl.status).toBe('sample');
    }
  });
});
