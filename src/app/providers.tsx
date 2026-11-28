import type { ReactNode } from 'react';
import { LearningProgressProvider } from '../hooks/useLearningProgress';
import { AppErrorBoundary } from '../components/feedback/AppErrorBoundary';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppErrorBoundary>
      <LearningProgressProvider>{children}</LearningProgressProvider>
    </AppErrorBoundary>
  );
}
