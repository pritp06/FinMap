import type { MarketHighlight } from '../../types';
import { SAMPLE_MARKET_HIGHLIGHTS } from '../sample-data/marketSamples';

/**
 * Provider-neutral adapter interface so the UI never couples to a single market data source
 * and always falls back to curated sample data if external requests fail or are offline.
 */
export interface MarketEducationDataAdapter {
  readonly providerName: string;
  fetchReferenceFundSnapshot(signal?: AbortSignal): Promise<MarketHighlight>;
}

type MfApiResponse = {
  meta?: {
    fund_house?: string;
    scheme_name?: string;
  };
  data?: Array<{
    date?: string;
    nav?: string;
  }>;
  status?: string;
};

/**
 * Optional public AMFI mutual fund data adapter (https://api.mfapi.in — no API key required).
 * Normalises external payloads as untrusted data and falls back cleanly on timeout or error.
 * Example scheme 120716: UTI Nifty 50 Index Fund - Direct Plan - Growth (used strictly as a public educational NAV example).
 */
export class MfApiEducationalAdapter implements MarketEducationDataAdapter {
  readonly providerName = 'MFAPI.in (Public AMFI Mirror)';
  private readonly schemeCode = '120716';

  async fetchReferenceFundSnapshot(signal?: AbortSignal): Promise<MarketHighlight> {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    const onParentAbort = () => controller.abort();
    signal?.addEventListener('abort', onParentAbort, { once: true });

    try {
      const response = await fetch(`https://api.mfapi.in/mf/${this.schemeCode}`, {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const raw: unknown = await response.json();
      return normaliseMfApiPayload(raw);
    } catch {
      const fallback = SAMPLE_MARKET_HIGHLIGHTS[1] as MarketHighlight;
      return {
        ...fallback,
        status: 'fallback',
        note: 'External public NAV feed unreachable or offline; showing clearly labelled FinMap sample data.',
      };
    } finally {
      window.clearTimeout(timeoutId);
      signal?.removeEventListener('abort', onParentAbort);
    }
  }
}

export function normaliseMfApiPayload(raw: unknown): MarketHighlight {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Malformed external payload');
  }
  const payload = raw as MfApiResponse;
  const latest = Array.isArray(payload.data) ? payload.data[0] : undefined;
  const previous = Array.isArray(payload.data) ? payload.data[1] : undefined;

  if (!latest?.nav || !latest?.date) {
    throw new Error('Missing NAV entry');
  }

  const latestNav = Number(latest.nav);
  const prevNav = previous?.nav ? Number(previous.nav) : NaN;
  if (!Number.isFinite(latestNav) || latestNav <= 0) {
    throw new Error('Invalid NAV number');
  }

  let direction: 'up' | 'down' | 'flat' = 'flat';
  let changeLabel = 'Latest AMFI NAV';

  if (Number.isFinite(prevNav) && prevNav > 0) {
    const pct = ((latestNav - prevNav) / prevNav) * 100;
    direction = pct > 0.005 ? 'up' : pct < -0.005 ? 'down' : 'flat';
    const prefix = pct > 0 ? '+' : '';
    changeLabel = `${prefix}${pct.toFixed(2)}% vs prior day`;
  }

  const schemeName = payload.meta?.scheme_name?.trim() || 'Reference Nifty 50 Index Fund (Direct)';

  return {
    id: 'mfapi-reference-nav',
    label: schemeName,
    value: `₹${latestNav.toFixed(2)}`,
    changeLabel,
    direction,
    status: 'historical',
    sourceName: 'MFAPI.in / AMFI Public NAV Feed',
    asOf: latest.date,
    note: 'End-of-day mutual fund NAV fetched on demand for educational illustration only — not investment advice.',
  };
}

export const defaultMarketAdapter: MarketEducationDataAdapter = new MfApiEducationalAdapter();
