import type { ReactNode } from 'react';
import type { DataSourceStatus } from '../../types';
import { Icon } from './Icon';
import styles from './ui.module.css';

export function DataStatusBadge({
  status,
  label,
}: {
  status: DataSourceStatus | 'success' | 'neutral';
  label?: string;
}) {
  const config: Record<
    DataSourceStatus | 'success' | 'neutral',
    { className: string | undefined; defaultLabel: string }
  > = {
    sample: { className: styles.sample, defaultLabel: 'Illustrative Sample Data' },
    simulated: { className: styles.simulated, defaultLabel: 'Fictional Simulation' },
    historical: { className: styles.historical, defaultLabel: 'Historical Public Data' },
    fallback: { className: styles.sample, defaultLabel: 'Sample Fallback (Offline/Unavailable)' },
    live: { className: styles.success, defaultLabel: 'External Feed' },
    success: { className: styles.success, defaultLabel: 'Completed' },
    neutral: { className: styles.neutral, defaultLabel: 'Educational' },
  };

  const { className, defaultLabel } = config[status];
  return <span className={`${styles.badge} ${className}`}>{label ?? defaultLabel}</span>;
}

export function EducationalNotice({
  tone = 'neutral',
  title,
  children,
}: {
  tone?: 'neutral' | 'amber' | 'rust';
  title: string;
  children: ReactNode;
}) {
  const toneClass = tone === 'amber' ? styles.amber : tone === 'rust' ? styles.rust : '';
  return (
    <aside className={`${styles.notice} ${toneClass}`} aria-label={title}>
      <div className={styles.noticeTitle}>
        <Icon name={tone === 'rust' ? 'alert' : 'info'} size={16} />
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </aside>
  );
}
