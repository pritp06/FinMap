import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title.includes('FinMap') ? title : `${title} — FinMap`;
  }, [title]);
}
