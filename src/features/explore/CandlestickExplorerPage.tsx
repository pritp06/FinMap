import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SAMPLE_CANDLESTICK_SERIES } from '../../integrations/sample-data/marketSamples';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DataStatusBadge, EducationalNotice } from '../../components/common/DataStatusBadge';
import { formatIndianNumber, formatInr } from '../../lib/formatting/currency';
import styles from './Explore.module.css';

export function CandlestickExplorerPage() {
  useDocumentTitle('Candlestick Explorer (Sample Data)');
  const { companyName, symbol, timeframe, bars } = SAMPLE_CANDLESTICK_SERIES;
  const [selectedIndex, setSelectedIndex] = useState(4);

  const selected = bars[selectedIndex] ?? bars[0]!;
  const isBullish = selected.close >= selected.open;

  const minPrice = Math.min(...bars.map((b) => b.low)) - 4;
  const maxPrice = Math.max(...bars.map((b) => b.high)) + 4;
  const priceSpan = maxPrice - minPrice;
  const maxVol = Math.max(...bars.map((b) => b.volume));

  const chartHeight = 220;
  const volTop = 240;
  const volHeight = 45;
  const toY = (price: number) => 20 + ((maxPrice - price) / priceSpan) * (chartHeight - 30);

  return (
    <div className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
      <Link to="/explore" style={{ fontSize: '0.85rem' }}>
        ← Back to Explore
      </Link>

      <header className="reading-column" style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <DataStatusBadge status="sample" label="Fictional Sample Stock Data" />
        </div>
        <h1 style={{ margin: 0 }}>Candlestick Chart Explorer</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          Select or focus any session candle below to inspect how Open, High, Low, Close, and
          trading volume are encoded visually.
        </p>
      </header>

      <div className={styles.ecosystemLayout}>
        <div className={styles.candleChartWrap}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '1rem',
            }}
          >
            <div>
              <strong>{companyName}</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Ticker: {symbol} · Timeframe: {timeframe}
              </div>
            </div>
            <div
              style={{ fontSize: '0.78rem', display: 'flex', gap: '1rem', alignItems: 'center' }}
            >
              <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                ▲ Bullish (Close ≥ Open)
              </span>
              <span style={{ color: 'var(--accent-rust)', fontWeight: 700 }}>
                ▼ Bearish (Close &lt; Open)
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 640 305"
            role="img"
            aria-label="Interactive illustrative candlestick chart for fictional stock Kaveri Textiles Ltd."
          >
            {[240, 250, 260, 270].map((tick) => {
              const y = toY(tick);
              if (y < 10 || y > chartHeight) return null;
              return (
                <g key={tick}>
                  <line x1="46" y1={y} x2="625" y2={y} stroke="#DFD8CC" strokeDasharray="3 3" />
                  <text x="4" y={y + 4} fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
                    ₹{tick}
                  </text>
                </g>
              );
            })}

            {bars.map((bar, idx) => {
              const x = 66 + idx * 40;
              const yHigh = toY(bar.high);
              const yLow = toY(bar.low);
              const yOpen = toY(bar.open);
              const yClose = toY(bar.close);
              const bullish = bar.close >= bar.open;
              const color = bullish ? '#14533D' : '#A93922';
              const bodyTop = Math.min(yOpen, yClose);
              const bodyHeight = Math.max(4, Math.abs(yOpen - yClose));
              const vBarH = Math.max(4, (bar.volume / maxVol) * volHeight);
              const isSelected = idx === selectedIndex;

              return (
                <g
                  key={bar.date}
                  tabIndex={0}
                  role="button"
                  aria-label={`${bar.date}: Open ${bar.open}, High ${bar.high}, Low ${bar.low}, Close ${bar.close}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && (
                    <rect
                      x={x - 16}
                      y="10"
                      width="32"
                      height="280"
                      rx="4"
                      fill="#14533D"
                      fillOpacity="0.08"
                    />
                  )}
                  <line x1={x} y1={yHigh} x2={x} y2={yLow} stroke={color} strokeWidth="2" />
                  <rect
                    x={x - 9}
                    y={bodyTop}
                    width="18"
                    height={bodyHeight}
                    rx="2"
                    fill={bullish ? color : color}
                    stroke={isSelected ? '#161A1D' : color}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  {/* Volume bar */}
                  <rect
                    x={x - 7}
                    y={volTop + (volHeight - vBarH)}
                    width="14"
                    height={vBarH}
                    fill={color}
                    fillOpacity="0.35"
                  />
                  <text
                    x={x}
                    y="300"
                    textAnchor="middle"
                    fontSize="9"
                    fill="#5D666E"
                    fontFamily="var(--font-mono)"
                  >
                    D{idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <aside className={styles.detailPanel} aria-live="polite">
          <p className="eyebrow" style={{ margin: '0 0 0.25rem' }}>
            Selected Session · {selected.date}
          </p>
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.45rem' }}>
            {isBullish ? '▲ Bullish Candle' : '▼ Bearish Candle'}
          </h2>

          <div className="table-scroll" style={{ marginBottom: '1rem' }}>
            <table className="data-table">
              <tbody>
                <tr>
                  <th scope="row">Open</th>
                  <td className="tabular-nums">{formatInr(selected.open)}</td>
                </tr>
                <tr>
                  <th scope="row">High</th>
                  <td className="tabular-nums">{formatInr(selected.high)}</td>
                </tr>
                <tr>
                  <th scope="row">Low</th>
                  <td className="tabular-nums">{formatInr(selected.low)}</td>
                </tr>
                <tr>
                  <th scope="row">Close</th>
                  <td className="tabular-nums">{formatInr(selected.close)}</td>
                </tr>
                <tr>
                  <th scope="row">Volume</th>
                  <td className="tabular-nums">{formatIndianNumber(selected.volume)} shares</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ margin: '0 0 1rem', fontSize: '0.92rem' }}>
            <strong>Reading this candle:</strong> {selected.note}
          </p>

          <EducationalNotice tone="rust" title="Patterns Do Not Predict Future Prices">
            This chart displays fictional sample data to explain OHLC anatomy. No candlestick shape
            or historical pattern guarantees how a real stock will move next.
          </EducationalNotice>
        </aside>
      </div>
    </div>
  );
}
