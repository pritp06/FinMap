import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from '../components/navigation/AppShell';
import { HomePage } from '../features/home/HomePage';

const LearnPage = lazy(() =>
  import('../features/learn/LearnPage').then((m) => ({ default: m.LearnPage })),
);
const ModuleDetailPage = lazy(() =>
  import('../features/learn/ModuleDetailPage').then((m) => ({ default: m.ModuleDetailPage })),
);
const LessonDetailPage = lazy(() =>
  import('../features/learn/LessonDetailPage').then((m) => ({ default: m.LessonDetailPage })),
);
const ExplorePage = lazy(() =>
  import('../features/explore/ExplorePage').then((m) => ({ default: m.ExplorePage })),
);
const MarketEcosystemPage = lazy(() =>
  import('../features/explore/MarketEcosystemPage').then((m) => ({
    default: m.MarketEcosystemPage,
  })),
);
const OrderFlowPage = lazy(() =>
  import('../features/explore/OrderFlowPage').then((m) => ({ default: m.OrderFlowPage })),
);
const CandlestickExplorerPage = lazy(() =>
  import('../features/explore/CandlestickExplorerPage').then((m) => ({
    default: m.CandlestickExplorerPage,
  })),
);
const ProductComparisonsPage = lazy(() =>
  import('../features/explore/ProductComparisonsPage').then((m) => ({
    default: m.ProductComparisonsPage,
  })),
);
const ToolsPage = lazy(() =>
  import('../features/tools/ToolsPage').then((m) => ({ default: m.ToolsPage })),
);
const SipCalculatorPage = lazy(() =>
  import('../features/tools/SipCalculatorPage').then((m) => ({ default: m.SipCalculatorPage })),
);
const CompoundInterestPage = lazy(() =>
  import('../features/tools/CompoundInterestPage').then((m) => ({
    default: m.CompoundInterestPage,
  })),
);
const SipVsLumpSumPage = lazy(() =>
  import('../features/tools/SipVsLumpSumPage').then((m) => ({ default: m.SipVsLumpSumPage })),
);
const IpoSimulatorPage = lazy(() =>
  import('../features/tools/IpoSimulatorPage').then((m) => ({ default: m.IpoSimulatorPage })),
);
const VirtualTradingPage = lazy(() =>
  import('../features/tools/VirtualTradingPage').then((m) => ({ default: m.VirtualTradingPage })),
);
const RiskInflationPage = lazy(() =>
  import('../features/tools/RiskInflationPage').then((m) => ({ default: m.RiskInflationPage })),
);
const GlossaryPage = lazy(() =>
  import('../features/glossary/GlossaryPage').then((m) => ({ default: m.GlossaryPage })),
);
const GlossaryTermPage = lazy(() =>
  import('../features/glossary/GlossaryTermPage').then((m) => ({ default: m.GlossaryTermPage })),
);
const QuizLandingPage = lazy(() =>
  import('../features/quiz/QuizLandingPage').then((m) => ({ default: m.QuizLandingPage })),
);
const QuizSessionPage = lazy(() =>
  import('../features/quiz/QuizSessionPage').then((m) => ({ default: m.QuizSessionPage })),
);
const NotFoundPage = lazy(() =>
  import('../features/not-found/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="container" style={{ paddingBlock: '3rem' }} role="status" aria-live="polite">
      <p style={{ color: 'var(--text-muted)' }}>Loading educational module…</p>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRouter() {
  return (
    <AppShell>
      <ScrollToTop />
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:moduleId" element={<ModuleDetailPage />} />
          <Route path="/lesson/:lessonId" element={<LessonDetailPage />} />

          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/market-ecosystem" element={<MarketEcosystemPage />} />
          <Route path="/explore/order-flow" element={<OrderFlowPage />} />
          <Route path="/explore/candlesticks" element={<CandlestickExplorerPage />} />
          <Route path="/explore/comparisons" element={<ProductComparisonsPage />} />

          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/sip-calculator" element={<SipCalculatorPage />} />
          <Route path="/tools/compound-interest" element={<CompoundInterestPage />} />
          <Route path="/tools/sip-vs-lumpsum" element={<SipVsLumpSumPage />} />
          <Route path="/tools/ipo-simulator" element={<IpoSimulatorPage />} />
          <Route path="/tools/virtual-trading" element={<VirtualTradingPage />} />
          <Route path="/tools/risk-inflation" element={<RiskInflationPage />} />

          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/glossary/:termId" element={<GlossaryTermPage />} />

          <Route path="/quiz" element={<QuizLandingPage />} />
          <Route path="/quiz/:quizId" element={<QuizSessionPage />} />

          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}
