import { useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DataStatusBadge } from '../common/DataStatusBadge';
import { Icon } from '../common/Icon';
import styles from './SignatureStockChart.module.css';

const SAMPLE_POINTS = [
  { x: 48, y: 205, label: 'Yr 1', note: 'Start (₹100 base)' },
  { x: 108, y: 190, label: 'Yr 2', note: 'Steady build' },
  { x: 168, y: 198, label: 'Yr 3', note: 'Market dip' },
  { x: 228, y: 164, label: 'Yr 4', note: 'Recovery' },
  { x: 288, y: 172, label: 'Yr 5', note: 'Volatility' },
  { x: 348, y: 132, label: 'Yr 6', note: 'Growth' },
  { x: 408, y: 142, label: 'Yr 7', note: 'Pullback' },
  { x: 468, y: 102, label: 'Yr 8', note: 'Expansion' },
  { x: 528, y: 84, label: 'Yr 9', note: 'Compounding' },
  { x: 588, y: 58, label: 'Yr 10', note: 'Illustrative end' },
];

const LINE_PATH = SAMPLE_POINTS.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
const AREA_PATH = `${LINE_PATH} L 588 232 L 48 232 Z`;

/**
 * Signature editorial chart for the FinMap homepage.
 * Uses pure SVG path animation with a full static fallback when prefers-reduced-motion
 * is active or when the user chooses Static mode.
 */
export function SignatureStockChart() {
  const prefersReducedMotion = useReducedMotion();
  const [staticOverride, setStaticOverride] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const shouldAnimate = !prefersReducedMotion && !staticOverride;

  return (
    <figure className={styles.chartFrame} aria-labelledby="signature-chart-title">
      <div className={styles.chartHeader}>
        <div className={styles.chartTitleGroup}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <DataStatusBadge status="sample" label="Illustrative Chart — Not Live Data" />
          </div>
          <h2 id="signature-chart-title" className={styles.chartTitle}>
            Why Long-Term Investing Is Rarely a Straight Line
          </h2>
        </div>

        <div className={styles.chartControls}>
          {!prefersReducedMotion && (
            <>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={() => {
                  setStaticOverride(false);
                  setReplayKey((k) => k + 1);
                }}
                aria-label="Replay chart drawing animation"
              >
                <Icon name="refresh" size={14} />
                <span>Replay</span>
              </button>
              <button
                type="button"
                className={styles.controlBtn}
                aria-pressed={staticOverride}
                onClick={() => setStaticOverride((prev) => !prev)}
              >
                <Icon name={staticOverride ? 'play' : 'pause'} size={14} />
                <span>{staticOverride ? 'Animate' : 'Static view'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className={styles.svgWrap}>
        <svg
          key={replayKey}
          viewBox="0 0 620 265"
          role="img"
          aria-label="Illustrative 10-year sample index chart showing temporary market dips along an upward educational curve"
        >
          <defs>
            <linearGradient id="finmapChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14533D" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#14533D" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal reference grid lines */}
          {[70, 124, 178, 232].map((yPos) => (
            <line
              key={yPos}
              x1="40"
              y1={yPos}
              x2="598"
              y2={yPos}
              stroke="#DFD8CC"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          ))}

          {/* Y-axis unit hint */}
          <text x="10" y="74" fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
            ₹240
          </text>
          <text x="10" y="128" fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
            ₹180
          </text>
          <text x="10" y="182" fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
            ₹120
          </text>
          <text x="10" y="236" fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
            ₹60
          </text>

          <path
            d={AREA_PATH}
            fill="url(#finmapChartFill)"
            className={shouldAnimate ? styles.animateArea : styles.areaFade}
          />

          <path
            d={LINE_PATH}
            fill="none"
            stroke="#14533D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${styles.linePath} ${shouldAnimate ? styles.animateDraw : ''}`}
          />

          {/* Key educational annotations */}
          <g className={shouldAnimate ? styles.animateDot : styles.milestoneDot}>
            <circle cx="168" cy="198" r="4.5" fill="#A93922" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x="168"
              y="218"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#A93922"
            >
              ▼ Normal dip
            </text>

            <circle cx="408" cy="142" r="4.5" fill="#945A09" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x="408"
              y="162"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#945A09"
            >
              Pullback
            </text>

            <circle cx="588" cy="58" r="5" fill="#14533D" stroke="#FFFFFF" strokeWidth="2" />
            <text x="578" y="42" textAnchor="end" fontSize="11" fontWeight="700" fill="#14533D">
              ▲ Time horizon
            </text>
          </g>

          {/* X-axis labels */}
          {SAMPLE_POINTS.filter((_, i) => i % 2 === 0 || i === SAMPLE_POINTS.length - 1).map(
            (pt) => (
              <text
                key={pt.label}
                x={pt.x}
                y="252"
                textAnchor="middle"
                fontSize="10.5"
                fill="#5D666E"
                fontFamily="var(--font-mono)"
              >
                {pt.label}
              </text>
            ),
          )}
        </svg>
      </div>

      <figcaption className={styles.chartFooter}>
        <span>
          <strong>Sample unit values (₹):</strong> Demonstrates normal market volatility vs
          long-term horizon. Not a forecast or real index feed.
        </span>
        <span>
          {prefersReducedMotion
            ? 'Reduced-motion mode active (static view).'
            : staticOverride
              ? 'Static view selected.'
              : 'SVG path draw active.'}
        </span>
      </figcaption>
    </figure>
  );
}
