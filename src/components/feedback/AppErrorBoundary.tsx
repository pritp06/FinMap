import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from '../common/ui.module.css';

type Props = { children: ReactNode };
type State = { hasError: boolean; message: string };

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected display error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('FinMap UI ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="container" style={{ paddingBlock: '4rem' }}>
          <div className={`${styles.notice} ${styles.rust}`} role="alert">
            <div className={styles.noticeTitle}>Something went wrong on this page</div>
            <p>
              Core FinMap educational content remains safe. You can reload this view or return to
              the Home page.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Detail: {this.state.message}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button
                type="button"
                className={`${styles.button} ${styles.buttonPrimary}`}
                onClick={() => this.setState({ hasError: false, message: '' })}
              >
                Try again
              </button>
              <Link to="/" className={`${styles.button} ${styles.buttonSecondary}`}>
                Return Home
              </Link>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
