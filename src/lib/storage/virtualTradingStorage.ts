import type {
  VirtualHolding,
  VirtualOrderMode,
  VirtualOrderSide,
  VirtualOrderType,
  VirtualPortfolioState,
  VirtualTradeRecord,
} from '../../types';

export const VIRTUAL_PORTFOLIO_KEY = 'finmap_virtual_trading_v1';
export const INITIAL_VIRTUAL_CASH = 1_00_000;

export function createDefaultVirtualPortfolio(): VirtualPortfolioState {
  return {
    cashBalance: INITIAL_VIRTUAL_CASH,
    holdings: [],
    history: [],
  };
}

/**
 * Conceptual charge estimator for educational simulation only.
 * Demonstrates that brokerage, exchange fees, and statutory taxes exist on trades.
 */
export function estimateSimulatedCharges(turnover: number, mode: VirtualOrderMode): number {
  if (turnover <= 0) {
    return 0;
  }
  const brokerage = mode === 'DELIVERY' ? 0 : Math.min(20, turnover * 0.0003);
  const statutoryRate = mode === 'DELIVERY' ? 0.0011 : 0.00035;
  return Number((brokerage + turnover * statutoryRate).toFixed(2));
}

export type SimulatedOrderInput = {
  symbol: string;
  companyName: string;
  side: VirtualOrderSide;
  mode: VirtualOrderMode;
  orderType: VirtualOrderType;
  quantity: number;
  executionPrice: number;
};

export type SimulatedOrderResult =
  | { ok: true; nextState: VirtualPortfolioState; record: VirtualTradeRecord }
  | { ok: false; error: string };

export function executeSimulatedOrder(
  state: VirtualPortfolioState,
  input: SimulatedOrderInput,
): SimulatedOrderResult {
  const qty = Math.floor(input.quantity);
  if (!Number.isFinite(qty) || qty <= 0) {
    return { ok: false, error: 'Quantity must be a positive whole number.' };
  }
  if (!Number.isFinite(input.executionPrice) || input.executionPrice <= 0) {
    return { ok: false, error: 'Price must be greater than zero.' };
  }

  const turnover = qty * input.executionPrice;
  const estimatedCharges = estimateSimulatedCharges(turnover, input.mode);

  const holdings = state.holdings.map((h) => ({ ...h }));
  const existingIndex = holdings.findIndex((h) => h.symbol === input.symbol);

  if (input.side === 'BUY') {
    const totalDebit = turnover + estimatedCharges;
    if (totalDebit > state.cashBalance) {
      return {
        ok: false,
        error: `Insufficient fictional cash balance. Needed ₹${totalDebit.toFixed(2)} including estimated charges.`,
      };
    }

    if (existingIndex >= 0) {
      const existing = holdings[existingIndex] as VirtualHolding;
      const newQty = existing.quantity + qty;
      const newAvg = (existing.avgPrice * existing.quantity + turnover) / newQty;
      holdings[existingIndex] = {
        ...existing,
        quantity: newQty,
        avgPrice: Number(newAvg.toFixed(2)),
      };
    } else {
      holdings.push({
        symbol: input.symbol,
        name: input.companyName,
        quantity: qty,
        avgPrice: Number(input.executionPrice.toFixed(2)),
      });
    }

    const record: VirtualTradeRecord = {
      id: `sim-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      symbol: input.symbol,
      side: 'BUY',
      mode: input.mode,
      orderType: input.orderType,
      quantity: qty,
      price: input.executionPrice,
      estimatedCharges,
      netTotal: Number(totalDebit.toFixed(2)),
    };

    return {
      ok: true,
      nextState: {
        cashBalance: Number((state.cashBalance - totalDebit).toFixed(2)),
        holdings,
        history: [record, ...state.history].slice(0, 30),
      },
      record,
    };
  }

  // SELL flow
  const existing = existingIndex >= 0 ? holdings[existingIndex] : undefined;
  if (!existing || existing.quantity < qty) {
    return {
      ok: false,
      error: `You currently hold ${existing?.quantity ?? 0} fictional shares of ${input.symbol}.`,
    };
  }

  const netCredit = Math.max(0, turnover - estimatedCharges);
  if (existing.quantity === qty) {
    holdings.splice(existingIndex, 1);
  } else {
    holdings[existingIndex] = {
      ...existing,
      quantity: existing.quantity - qty,
    };
  }

  const record: VirtualTradeRecord = {
    id: `sim-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    symbol: input.symbol,
    side: 'SELL',
    mode: input.mode,
    orderType: input.orderType,
    quantity: qty,
    price: input.executionPrice,
    estimatedCharges,
    netTotal: Number(netCredit.toFixed(2)),
  };

  return {
    ok: true,
    nextState: {
      cashBalance: Number((state.cashBalance + netCredit).toFixed(2)),
      holdings,
      history: [record, ...state.history].slice(0, 30),
    },
    record,
  };
}

export function loadVirtualPortfolio(): VirtualPortfolioState {
  try {
    if (typeof window === 'undefined') {
      return createDefaultVirtualPortfolio();
    }
    const raw = window.localStorage.getItem(VIRTUAL_PORTFOLIO_KEY);
    if (!raw) {
      return createDefaultVirtualPortfolio();
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return createDefaultVirtualPortfolio();
    }
    const obj = parsed as Record<string, unknown>;
    if (
      typeof obj.cashBalance === 'number' &&
      Number.isFinite(obj.cashBalance) &&
      Array.isArray(obj.holdings) &&
      Array.isArray(obj.history)
    ) {
      return parsed as VirtualPortfolioState;
    }
    return createDefaultVirtualPortfolio();
  } catch {
    return createDefaultVirtualPortfolio();
  }
}

export function saveVirtualPortfolio(state: VirtualPortfolioState): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(VIRTUAL_PORTFOLIO_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota or private-browsing failures silently; UI stays functional.
  }
}
