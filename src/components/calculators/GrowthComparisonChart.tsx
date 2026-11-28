import type { YearlySnapshot } from '../../lib/calculations/finance';
import { formatInrCompact } from '../../lib/formatting/currency';

export function GrowthComparisonChart({
  schedule,
  title,
}: {
  schedule: YearlySnapshot[];
  title: string;
}) {
  if (schedule.length === 0) {
    return null;
  }

  // Sample down to at most 12 bars so chart remains legible on mobile widths
  const step = Math.max(1, Math.ceil(schedule.length / 12));
  const points = schedule.filter((_, idx) => idx % step === 0 || idx === schedule.length - 1);
  const maxValue = Math.max(...points.map((p) => p.estimatedValue), 1);

  return (
    <figure
      style={{
        margin: 0,
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '1rem',
      }}
    >
      <figcaption style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.75rem' }}>
        {title}
      </figcaption>
      <svg
        viewBox="0 0 600 220"
        role="img"
        aria-label={`${title} showing invested principal versus illustrative total value over time`}
      >
        {points.map((pt, idx) => {
          const barWidth = Math.min(34, 460 / points.length);
          const slotWidth = 520 / points.length;
          const x = 58 + idx * slotWidth + (slotWidth - barWidth) / 2;
          const totalH = (pt.estimatedValue / maxValue) * 155;
          const investedH = (pt.invested / maxValue) * 155;
          const gainH = Math.max(0, totalH - investedH);
          const yTotal = 180 - totalH;
          const yInvested = 180 - investedH;

          return (
            <g key={pt.year}>
              {/* Estimated gain segment */}
              <rect x={x} y={yTotal} width={barWidth} height={gainH} fill="#14533D" rx="2" />
              {/* Invested principal segment */}
              <rect x={x} y={yInvested} width={barWidth} height={investedH} fill="#C5BCAD" />
              <text
                x={x + barWidth / 2}
                y="198"
                textAnchor="middle"
                fontSize="10"
                fill="#5D666E"
                fontFamily="var(--font-mono)"
              >
                Y{pt.year}
              </text>
            </g>
          );
        })}

        <text x="4" y="30" fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
          {formatInrCompact(maxValue)}
        </text>
        <text x="4" y="182" fontSize="10" fill="#5D666E" fontFamily="var(--font-mono)">
          ₹0
        </text>
      </svg>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.78rem',
          color: 'var(--text-secondary)',
          marginTop: '0.5rem',
        }}
      >
        <span>■ Principal / Invested (grey)</span>
        <span style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>
          ■ Illustrative Estimated Gain (green)
        </span>
      </div>
    </figure>
  );
}
