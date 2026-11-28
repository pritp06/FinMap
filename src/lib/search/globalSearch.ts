import { ALL_LESSONS } from '../../content/lessons';
import { LEARNING_MODULES } from '../../content/modules';
import { GLOSSARY_TERMS } from '../../content/glossary';
import { TOPIC_QUIZZES } from '../../content/quizzes';

export type SearchResultItem = {
  id: string;
  kind: 'Lesson' | 'Module' | 'Glossary' | 'Tool' | 'Explore' | 'Quiz';
  title: string;
  subtitle: string;
  route: string;
};

const STATIC_RESOURCES: SearchResultItem[] = [
  {
    id: 'explore-ecosystem',
    kind: 'Explore',
    title: 'Indian Market Ecosystem Diagram',
    subtitle: 'Interactive guide to NSE, BSE, SEBI, NSDL, CDSL, DPs, Clearing Corporations & RBI',
    route: '/explore/market-ecosystem',
  },
  {
    id: 'explore-order-flow',
    kind: 'Explore',
    title: 'Order-to-Settlement Flow (T+1)',
    subtitle: 'Step-by-step lifecycle from clicking Buy to Demat credit',
    route: '/explore/order-flow',
  },
  {
    id: 'explore-candlesticks',
    kind: 'Explore',
    title: 'Candlestick Explorer (Sample Data)',
    subtitle: 'Inspect OHLC anatomy, wicks, and volume on illustrative bars',
    route: '/explore/candlesticks',
  },
  {
    id: 'explore-comparisons',
    kind: 'Explore',
    title: 'Investment Product Comparisons',
    subtitle: 'Stocks vs Mutual Funds, ETFs vs Index Funds, Saving vs Investing vs Trading',
    route: '/explore/comparisons',
  },
  {
    id: 'tool-sip',
    kind: 'Tool',
    title: 'SIP Calculator',
    subtitle: 'Estimate systematic monthly investing growth with transparent assumptions',
    route: '/tools/sip-calculator',
  },
  {
    id: 'tool-ci',
    kind: 'Tool',
    title: 'Compound Interest Calculator',
    subtitle: 'Explore annual, quarterly, and monthly compounding growth in INR',
    route: '/tools/compound-interest',
  },
  {
    id: 'tool-sip-lump',
    kind: 'Tool',
    title: 'SIP vs Lump-Sum Comparison',
    subtitle: 'Compare equal capital deployed gradually vs upfront under shared assumptions',
    route: '/tools/sip-vs-lumpsum',
  },
  {
    id: 'tool-ipo',
    kind: 'Tool',
    title: 'IPO Application Simulator',
    subtitle: 'Calculate lot application amounts and hypothetical oversubscription scenarios',
    route: '/tools/ipo-simulator',
  },
  {
    id: 'tool-virtual',
    kind: 'Tool',
    title: 'Virtual Trading Practice (Fictional)',
    subtitle: 'Practise Market and Limit orders using ₹1,00,000 fictional paper cash',
    route: '/tools/virtual-trading',
  },
  {
    id: 'tool-risk',
    kind: 'Tool',
    title: 'Risk, Return & Inflation Explorer',
    subtitle: 'See inflation purchasing-power erosion, asset risk spectrum & myths vs reality',
    route: '/tools/risk-inflation',
  },
];

/**
 * Searches educational curriculum, glossary, explore guides, quizzes, and tools.
 * Never outputs personalised buy/sell recommendations.
 */
export function searchFinMap(rawQuery: string, limit = 18): SearchResultItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return [];
  }

  const results: Array<{ score: number; item: SearchResultItem }> = [];

  for (const term of GLOSSARY_TERMS) {
    const haystack = `${term.term} ${term.shortName ?? ''} ${term.definition}`.toLowerCase();
    if (haystack.includes(q)) {
      const score = term.term.toLowerCase().startsWith(q) ? 10 : 6;
      results.push({
        score,
        item: {
          id: `g-${term.id}`,
          kind: 'Glossary',
          title: term.term,
          subtitle: term.definition,
          route: `/glossary/${term.id}`,
        },
      });
    }
  }

  for (const lesson of ALL_LESSONS) {
    const haystack = `${lesson.title} ${lesson.summary}`.toLowerCase();
    if (haystack.includes(q)) {
      const score = lesson.title.toLowerCase().includes(q) ? 8 : 5;
      results.push({
        score,
        item: {
          id: `l-${lesson.id}`,
          kind: 'Lesson',
          title: lesson.title,
          subtitle: lesson.summary,
          route: `/lesson/${lesson.id}`,
        },
      });
    }
  }

  for (const mod of LEARNING_MODULES) {
    const haystack = `${mod.title} ${mod.description}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        score: 7,
        item: {
          id: `m-${mod.id}`,
          kind: 'Module',
          title: `Module ${mod.number}: ${mod.title}`,
          subtitle: mod.description,
          route: `/learn/${mod.id}`,
        },
      });
    }
  }

  for (const res of STATIC_RESOURCES) {
    const haystack = `${res.title} ${res.subtitle}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({ score: 7, item: res });
    }
  }

  for (const quiz of TOPIC_QUIZZES) {
    const haystack = `${quiz.title} ${quiz.description}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        score: 5,
        item: {
          id: `q-${quiz.id}`,
          kind: 'Quiz',
          title: `${quiz.title} Quiz`,
          subtitle: quiz.description,
          route: `/quiz/${quiz.id}`,
        },
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}
