import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import uiStyles from '../../components/common/ui.module.css';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');
  return (
    <div className="container" style={{ paddingBlock: '5rem' }}>
      <p className="eyebrow">404</p>
      <h1 style={{ margin: '0.25rem 0 0.75rem' }}>This page isn’t on the map</h1>
      <p className="lead reading-column">
        The route you visited does not exist. Use the links below to jump back into the FinMap
        curriculum, visual explorers, or tools.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
        <Link to="/" className={`${uiStyles.button} ${uiStyles.buttonPrimary}`}>
          Go to Home
        </Link>
        <Link to="/learn" className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}>
          Browse 15 Learning Modules
        </Link>
        <Link to="/glossary" className={`${uiStyles.button} ${uiStyles.buttonSecondary}`}>
          Open Glossary
        </Link>
      </div>
    </div>
  );
}
