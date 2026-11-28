import { describe, expect, it, vi } from 'vitest';
import {
  CURRENT_SCHEMA_VERSION,
  loadLearningProgress,
  parseStoredProgress,
  saveLearningProgress,
} from '../lib/storage/progressStorage';
import {
  MfApiEducationalAdapter,
  normaliseMfApiPayload,
} from '../integrations/api/marketDataAdapter';
import { searchFinMap } from '../lib/search/globalSearch';

describe('Local progress storage resilience', () => {
  it('handles malformed JSON without crashing', () => {
    const parsed = parseStoredProgress('{bad json');
    expect(parsed.wasRecovered).toBe(true);
    expect(parsed.progress.completedLessonIds).toEqual([]);
    expect(parsed.progress.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
  });

  it('resets incompatible schema versions safely', () => {
    const parsed = parseStoredProgress(
      JSON.stringify({ schemaVersion: 99, completedLessonIds: ['lesson-1-1'] }),
    );
    expect(parsed.wasRecovered).toBe(true);
    expect(parsed.progress.completedLessonIds).toEqual([]);
  });

  it('handles unavailable storage gracefully', () => {
    const throwingStorage = {
      getItem: () => {
        throw new Error('Quota/Security error');
      },
      setItem: () => {
        throw new Error('Quota/Security error');
      },
      removeItem: () => {},
      clear: () => {},
      key: () => null,
      length: 0,
    } as Storage;

    const loadRes = loadLearningProgress(throwingStorage);
    expect(loadRes.storageAvailable).toBe(false);
    expect(saveLearningProgress(loadRes.progress, throwingStorage)).toBe(false);
  });
});

describe('Market data adapter and fallback', () => {
  it('normalises valid MFAPI payload cleanly', () => {
    const norm = normaliseMfApiPayload({
      meta: { scheme_name: 'Nifty 50 Index Direct' },
      data: [
        { date: '27-11-2026', nav: '205.50' },
        { date: '26-11-2026', nav: '200.00' },
      ],
    });
    expect(norm.value).toBe('₹205.50');
    expect(norm.direction).toBe('up');
    expect(norm.status).toBe('historical');
  });

  it('falls back to sample data when external fetch fails', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network down'));
    const adapter = new MfApiEducationalAdapter();
    const res = await adapter.fetchReferenceFundSnapshot();
    expect(res.status).toBe('fallback');
    expect(res.sourceName).toContain('FinMap');
    fetchSpy.mockRestore();
  });
});

describe('Global search', () => {
  it('finds glossary terms, lessons, and tools for Indian market queries', () => {
    const nsdlResults = searchFinMap('NSDL');
    expect(nsdlResults.length).toBeGreaterThan(0);
    expect(nsdlResults.some((item) => item.kind === 'Glossary')).toBe(true);

    const sipResults = searchFinMap('SIP');
    expect(sipResults.some((item) => item.route === '/tools/sip-calculator')).toBe(true);
  });
});
