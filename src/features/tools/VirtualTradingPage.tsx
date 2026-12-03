import { useState } from 'react';
import { Link } from 'react-router-dom';
import { VIRTUAL_SAMPLE_INSTRUMENTS } from '../../integrations/sample-data/marketSamples';
import {
  createDefaultVirtualPortfolio,
  estimateSimulatedCharges,
  executeSimulatedOrder,
  INITIAL_VIRTUAL_CASH,
  loadVirtualPortfolio,
  saveVirtualPortfolio,
} from '../../lib/storage/virtualTradingStorage';
import { formatInr } from '../../lib/formatting/currency';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import type { VirtualOrderMode, VirtualOrderSide, VirtualOrderType } from '../../types';
import uiStyles from '../../components/common/ui.module.css';
import styles from './Tools.module.css';

export function VirtualTradingPage() {
  useDocumentTitle('Virtual Trading Practice (Fictional)');
  const [portfolio, setPortfolio] = useState(() => loadVirtualPortfolio());
  const [selectedSymbol, setSelectedSymbol] = useState(VIRTUAL_SAMPLE_INSTRUMENTS[0]!.symbol);
  const [side, setSide] = useState<VirtualOrderSide>('BUY');
  const [mode, setMode] = useState<VirtualOrderMode>('DELIVERY');
  const [orderType, setOrderType] = useState<VirtualOrderType>('MARKET');
  const [qtyRaw, setQtyRaw] = useState('10');
  const [limitPriceRaw, setLimitPriceRaw] = useState(
    String(VIRTUAL_SAMPLE_INSTRUMENTS[0]!.samplePrice),
  );
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; text: string } | null>(
    null,
  );

  const instrument =
    VIRTUAL_SAMPLE_INSTRUMENTS.find((item) => item.symbol === selectedSymbol) ??
    VIRTUAL_SAMPLE_INSTRUMENTS[0]!;

  const parsedQty = Math.floor(Number(qtyRaw) || 0);
  const effectivePrice =
    orderType === 'MARKET'
      ? instrument.samplePrice
      : Number(limitPriceRaw) || instrument.samplePrice;
  const previewTurnover = Math.max(0, parsedQty) * Math.max(0, effectivePrice);
  const previewCharges = estimateSimulatedCharges(previewTurnover, mode);

  const holdingsValue = portfolio.holdings.reduce((sum, h) => {
    const inst = VIRTUAL_SAMPLE_INSTRUMENTS.find((x) => x.symbol === h.symbol);
    return sum + h.quantity * (inst?.samplePrice ?? h.avgPrice);
  }, 0);

  function handleSymbolChange(nextSym: string) {
    setSelectedSymbol(nextSym);
    const nextInst = VIRTUAL_SAMPLE_INSTRUMENTS.find((x) => x.symbol === nextSym);
    if (nextInst) {
      setLimitPriceRaw(String(nextInst.samplePrice));
    }
    setFeedback(null);
  }

  function handlePlaceSimulatedOrder(e: React.FormEvent) {
    e.preventDefault();
    const res = executeSimulatedOrder(portfolio, {
      symbol: instrument.symbol,
      companyName: instrument.name,
      side,
      mode,
      orderType,
      quantity: Number(qtyRaw),
      executionPrice: effectivePrice,
    });

    if (!res.ok) {
      setFeedback({ tone: 'error', text: res.error });
      return;
    }

    setPortfolio(res.nextState);
    saveVirtualPortfolio(res.nextState);
    setFeedback({
      tone: 'success',
      text: `Simulated ${res.record.side} recorded: ${res.record.quantity} × ${res.record.symbol} at ${formatInr(res.record.price, 2)} (est. charges ${formatInr(res.record.estimatedCharges, 2)}).`,
    });
  }

  function handleResetSandbox() {
    const fresh = createDefaultVirtualPortfolio();
    setPortfolio(fresh);
    saveVirtualPortfolio(fresh);
    setFeedback({ tone: 'success', text: 'Virtual sandbox reset to ₹1,00,000 fictional balance.' });
  }

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/tools" style={{ fontSize: '0.85rem' }}>
        ← Back to Tools
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge
            status="simulated"
            label="100% Fictional Sandbox — No Real Broker or Live Prices"
          />
        </div>
        <h1 style={{ margin: 0 }}>Virtual Trading Practice</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Practise placing Market vs Limit and Delivery vs Intraday practice orders using fictional
          sample stocks and paper INR—completely offline from real exchanges.
        </p>
      </header>

      <div style={{ marginTop: '1.25rem' }}>
        <EducationalNotice tone="rust" title="Simulated Practice Disclaimer">
          All companies and prices below are fictional educational samples. No real orders are
          placed, no brokerage account is connected, and simulated results do not represent real
          market liquidity, slippage, or trading outcomes.
        </EducationalNotice>
      </div>

      <div className={styles.calculatorLayout}>
        <form className={styles.formPanel} onSubmit={handlePlaceSimulatedOrder}>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Place Practice Order</h2>

          <div className={styles.fieldGroup}>
            <label htmlFor="vt-instrument" className={styles.fieldLabel}>
              Fictional Sample Instrument
            </label>
            <select
              id="vt-instrument"
              className={styles.fieldInput}
              value={instrument.symbol}
              onChange={(e) => handleSymbolChange(e.target.value)}
            >
              {VIRTUAL_SAMPLE_INSTRUMENTS.map((inst) => (
                <option key={inst.symbol} value={inst.symbol}>
                  {inst.name} ({formatInr(inst.samplePrice, 2)})
                </option>
              ))}
            </select>
            <span className={styles.fieldHint}>{instrument.description}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setSide('BUY')}
              className={`${uiStyles.button} ${
                side === 'BUY' ? uiStyles.buttonPrimary : uiStyles.buttonSecondary
              }`}
            >
              BUY
            </button>
            <button
              type="button"
              onClick={() => setSide('SELL')}
              className={`${uiStyles.button} ${
                side === 'SELL' ? uiStyles.buttonPrimary : uiStyles.buttonSecondary
              }`}
            >
              SELL
            </button>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="vt-mode" className={styles.fieldLabel}>
              Product Type
            </label>
            <select
              id="vt-mode"
              className={styles.fieldInput}
              value={mode}
              onChange={(e) => setMode(e.target.value as VirtualOrderMode)}
            >
              <option value="DELIVERY">Delivery (CNC — Hold past today)</option>
              <option value="INTRADAY">Intraday (MIS — Conceptual practice)</option>
            </select>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="vt-ordertype" className={styles.fieldLabel}>
              Order Type
            </label>
            <select
              id="vt-ordertype"
              className={styles.fieldInput}
              value={orderType}
              onChange={(e) => setOrderType(e.target.value as VirtualOrderType)}
            >
              <option value="MARKET">
                Market Order (Sample price {formatInr(instrument.samplePrice, 2)})
              </option>
              <option value="LIMIT">Limit Order (Specify educational price)</option>
            </select>
          </div>

          {orderType === 'LIMIT' && (
            <div className={styles.fieldGroup}>
              <label htmlFor="vt-limit" className={styles.fieldLabel}>
                Simulated Limit Price (₹)
              </label>
              <input
                id="vt-limit"
                type="number"
                step="0.5"
                min="1"
                className={styles.fieldInput}
                value={limitPriceRaw}
                onChange={(e) => setLimitPriceRaw(e.target.value)}
              />
            </div>
          )}

          <div className={styles.fieldGroup}>
            <label htmlFor="vt-qty" className={styles.fieldLabel}>
              Quantity (Shares)
            </label>
            <input
              id="vt-qty"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              className={styles.fieldInput}
              value={qtyRaw}
              onChange={(e) => setQtyRaw(e.target.value)}
            />
          </div>

          <div
            style={{
              background: 'var(--bg-surface)',
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.82rem',
            }}
          >
            <div>Order Value: {formatInr(previewTurnover, 2)}</div>
            <div>Conceptual Fees/Taxes: {formatInr(previewCharges, 2)}</div>
          </div>

          <button type="submit" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
            Simulate {side} Order
          </button>

          {feedback && (
            <div
              role="status"
              style={{
                padding: '0.75rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                background:
                  feedback.tone === 'success'
                    ? 'var(--brand-primary-soft)'
                    : 'var(--accent-rust-soft)',
              }}
            >
              {feedback.text}
            </div>
          )}
        </form>

        <div className={styles.resultsPanel}>
          <div className={styles.kpiRow}>
            <div className={styles.kpiCard}>
              <div className={styles.kpiLabel}>Fictional Cash Available</div>
              <div className={`${styles.kpiValue} tabular-nums`}>
                {formatInr(portfolio.cashBalance, 2)}
              </div>
            </div>
            <div className={styles.kpiCard}>
              <div className={styles.kpiLabel}>Simulated Holdings Value</div>
              <div className={`${styles.kpiValue} tabular-nums`}>{formatInr(holdingsValue, 2)}</div>
            </div>
            <div className={styles.kpiCard}>
              <div className={styles.kpiLabel}>Starting Paper Capital</div>
              <div className={`${styles.kpiValue} tabular-nums`}>
                {formatInr(INITIAL_VIRTUAL_CASH)}
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.6rem',
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Simulated Holdings</h2>
              <button
                type="button"
                className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}
                onClick={handleResetSandbox}
              >
                Reset Sandbox
              </button>
            </div>

            {portfolio.holdings.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>
                No fictional shares held yet. Place a simulated BUY order on the left to observe how
                average buy price and cash balance update.
              </p>
            ) : (
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Sample Stock</th>
                      <th scope="col">Qty</th>
                      <th scope="col">Avg Price</th>
                      <th scope="col">Sample Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.holdings.map((h) => (
                      <tr key={h.symbol}>
                        <th scope="row">
                          {h.name} <span className="font-mono">({h.symbol})</span>
                        </th>
                        <td className="tabular-nums">{h.quantity}</td>
                        <td className="tabular-nums">{formatInr(h.avgPrice, 2)}</td>
                        <td className="tabular-nums">{formatInr(h.quantity * h.avgPrice, 2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {portfolio.history.length > 0 && (
            <div>
              <h2 style={{ margin: '0 0 0.6rem', fontSize: '1.25rem' }}>
                Simulated Order Log (Local Browser)
              </h2>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Side</th>
                      <th scope="col">Instrument</th>
                      <th scope="col">Mode / Type</th>
                      <th scope="col">Qty × Price</th>
                      <th scope="col">Est. Charges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.history.map((rec) => (
                      <tr key={rec.id}>
                        <td>
                          <strong>{rec.side}</strong>
                        </td>
                        <td>{rec.symbol}</td>
                        <td>
                          {rec.mode} · {rec.orderType}
                        </td>
                        <td className="tabular-nums">
                          {rec.quantity} × {formatInr(rec.price, 2)}
                        </td>
                        <td className="tabular-nums">{formatInr(rec.estimatedCharges, 2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
