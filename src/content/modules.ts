import type { LearningModule } from '../types';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'module-1',
    number: 1,
    stageId: 'stage-1',
    title: 'Stock Market Fundamentals',
    description:
      'What a share represents, why companies raise capital by issuing shares, saving vs investing vs trading, and primary vs secondary markets.',
    estimatedMinutes: 14,
    outcomes: [
      'Explain share ownership in plain English',
      'Distinguish saving, long-term investing, and short-term trading',
      'Identify primary vs secondary market transactions',
    ],
    lessonIds: ['lesson-1-1', 'lesson-1-2'],
    quizId: 'quiz-module-1',
  },
  {
    id: 'module-2',
    number: 2,
    stageId: 'stage-1',
    title: 'How the Indian Stock Market Works',
    description:
      'The roles of NSE, BSE, SEBI, depositories (NSDL & CDSL), Depository Participants (DPs), Clearing Corporations, RTAs, and RBI.',
    estimatedMinutes: 16,
    outcomes: [
      'Differentiate exchanges (NSE/BSE) from depositories (NSDL/CDSL)',
      'Understand SEBI’s investor-protection mandate vs RBI’s banking/monetary role',
      'Trace how Clearing Corporations, DPs, and RTAs connect',
    ],
    lessonIds: ['lesson-2-1', 'lesson-2-2'],
    quizId: 'quiz-module-2',
  },
  {
    id: 'module-3',
    number: 3,
    stageId: 'stage-1',
    title: 'Types of Financial Markets',
    description:
      'Equity, debt, money, commodity, currency, and derivatives markets—and why risk rises steeply in leveraged segments.',
    estimatedMinutes: 12,
    outcomes: [
      'Contrast equity ownership with debt lending',
      'Recognise money market instruments vs capital markets',
      'Understand why derivatives carry higher complexity and risk',
    ],
    lessonIds: ['lesson-3-1'],
    quizId: 'quiz-module-3',
  },
  {
    id: 'module-4',
    number: 4,
    stageId: 'stage-2',
    title: 'IPO (Initial Public Offering)',
    description:
      'How a private company goes public: DRHP & RHP, price bands, lot sizes, QIB/NII/Retail categories, ASBA/UPI mandates, allotment, and listing.',
    estimatedMinutes: 16,
    outcomes: [
      'Read key terms in a Draft Red Herring Prospectus (DRHP)',
      'Calculate an IPO application amount using price band and lot size',
      'Understand why applying does not guarantee allotment',
    ],
    lessonIds: ['lesson-4-1', 'lesson-4-2'],
    quizId: 'quiz-module-4',
  },
  {
    id: 'module-5',
    number: 5,
    stageId: 'stage-2',
    title: 'Stock Trading Fundamentals',
    description:
      'Market and limit orders, bid-ask spread, liquidity, volatility, circuit limits, intraday vs delivery, statutory charges, and T+1 settlement.',
    estimatedMinutes: 18,
    outcomes: [
      'Choose conceptually between a market order and a limit order',
      'Explain bid-ask spread, liquidity, and circuit filters',
      'Follow the Indian T+1 trade settlement lifecycle',
    ],
    lessonIds: ['lesson-5-1', 'lesson-5-2'],
    quizId: 'quiz-module-5',
  },
  {
    id: 'module-6',
    number: 6,
    stageId: 'stage-2',
    title: 'Demat, Trading and Bank Accounts',
    description:
      'The three-in-one relationship, KYC and PAN, BO ID and DP ID, Consolidated Account Statement (CAS), and account security hygiene.',
    estimatedMinutes: 12,
    outcomes: [
      'Explain what each of the three accounts holds (money, orders, shares)',
      'Identify PAN, KYC, DP ID, and BO ID roles',
      'Read a Consolidated Account Statement (CAS) for verification',
    ],
    lessonIds: ['lesson-6-1'],
    quizId: 'quiz-module-6',
  },
  {
    id: 'module-7',
    number: 7,
    stageId: 'stage-2',
    title: 'Brokers and Trading Platforms',
    description:
      'What a SEBI-registered stockbroker does, full-service vs discount broker models, fee structures, and neutral questions to ask before choosing.',
    estimatedMinutes: 11,
    outcomes: [
      'Compare full-service and discount brokerage models',
      'Spot hidden platform and regulatory fee components',
      'Apply an objective checklist without relying on hype',
    ],
    lessonIds: ['lesson-7-1'],
    quizId: 'quiz-module-7',
  },
  {
    id: 'module-8',
    number: 8,
    stageId: 'stage-3',
    title: 'Stocks and Companies',
    description:
      'Market capitalisation, SEBI large-/mid-/small-cap tiers, dividends, corporate actions (splits, bonuses, rights), and introductory ratios.',
    estimatedMinutes: 15,
    outcomes: [
      'Calculate market capitalisation from share price and share count',
      'Understand large-cap, mid-cap, and small-cap risk profiles',
      'Distinguish stock splits from bonus issues and dividends',
    ],
    lessonIds: ['lesson-8-1', 'lesson-8-2'],
    quizId: 'quiz-module-8',
  },
  {
    id: 'module-11',
    number: 11,
    stageId: 'stage-3',
    title: 'Mutual Funds',
    description:
      'Pooled investing, Asset Management Companies (AMCs), NAV, equity/debt/hybrid categories, expense ratio, exit load, Riskometer, and active vs passive funds.',
    estimatedMinutes: 15,
    outcomes: [
      'Understand what Net Asset Value (NAV) actually represents',
      'Compare active funds vs passive index funds on cost and approach',
      'Read the SEBI Riskometer, SID, and expense ratio disclosures',
    ],
    lessonIds: ['lesson-11-1', 'lesson-11-2'],
    quizId: 'quiz-module-11',
  },
  {
    id: 'module-12',
    number: 12,
    stageId: 'stage-3',
    title: 'SIP, Compounding and ETFs',
    description:
      'Systematic Investment Plans, lump-sum deployment, compounding mechanics, rupee-cost averaging (and its limits), and Exchange-Traded Funds.',
    estimatedMinutes: 15,
    outcomes: [
      'Explain how compounding accelerates over longer horizons',
      'Understand rupee-cost averaging and when it does not protect against losses',
      'Compare ETFs with traditional mutual fund units',
    ],
    lessonIds: ['lesson-12-1', 'lesson-12-2'],
    quizId: 'quiz-module-12',
  },
  {
    id: 'module-13',
    number: 13,
    stageId: 'stage-3',
    title: 'Stock Market Indices',
    description:
      'How indices work, Nifty 50 and BSE Sensex, free-float market-cap weighting, benchmarking, and why an index differs from a single stock.',
    estimatedMinutes: 11,
    outcomes: [
      'Explain what Nifty 50 and Sensex measure',
      'Understand free-float weighting conceptually',
      'Use an index as a benchmark rather than a buy signal',
    ],
    lessonIds: ['lesson-13-1'],
    quizId: 'quiz-module-13',
  },
  {
    id: 'module-9',
    number: 9,
    stageId: 'stage-4',
    title: 'Fundamental Analysis',
    description:
      'Evaluating a business: revenue, operating profit, net profit, cash flows, balance sheet basics, ROE, P/E, Debt-to-Equity, and qualitative moats.',
    estimatedMinutes: 16,
    outcomes: [
      'Read the relationship between revenue, profit, and operating cash flow',
      'Interpret basic balance sheet items (assets, liabilities, equity)',
      'Recognise why historical ratios never guarantee future business results',
    ],
    lessonIds: ['lesson-9-1', 'lesson-9-2'],
    quizId: 'quiz-module-9',
  },
  {
    id: 'module-10',
    number: 10,
    stageId: 'stage-5',
    title: 'Technical Analysis',
    description:
      'Candlestick anatomy, trends, timeframes, support and resistance zones, volume confirmation, basic indicators, and strict limitations of pattern reading.',
    estimatedMinutes: 15,
    outcomes: [
      'Read Open, High, Low, and Close from a candlestick',
      'Distinguish support/resistance zones from rigid lines',
      'Explain why chart patterns are probabilities, never certainties',
    ],
    lessonIds: ['lesson-10-1', 'lesson-10-2'],
    quizId: 'quiz-module-10',
  },
  {
    id: 'module-14',
    number: 14,
    stageId: 'stage-6',
    title: 'Other Investment Products',
    description:
      'Government securities (G-Secs), Treasury Bills, corporate bonds, REITs, InvITs, commodities, and why futures and options carry asymmetric risks.',
    estimatedMinutes: 13,
    outcomes: [
      'Understand fixed-income instruments like T-Bills and G-Secs',
      'Recognise income-distributing structures like REITs and InvITs',
      'Understand why retail participation in derivatives has high loss rates',
    ],
    lessonIds: ['lesson-14-1'],
    quizId: 'quiz-module-14',
  },
  {
    id: 'module-15',
    number: 15,
    stageId: 'stage-6',
    title: 'Risks, Taxation and Investor Safety',
    description:
      'Market, liquidity, inflation, and concentration risk; Indian capital gains taxation concepts; spotting scams and impersonation; and SEBI SCORES.',
    estimatedMinutes: 16,
    outcomes: [
      'Identify four core investment risks and how diversification helps',
      'Understand STCG, LTCG, and dividend tax concepts at a high level',
      'Verify official SEBI intermediaries and file grievances via SEBI SCORES',
    ],
    lessonIds: ['lesson-15-1', 'lesson-15-2'],
    quizId: 'quiz-module-15',
  },
];

export function getModuleById(moduleId: string): LearningModule | undefined {
  return LEARNING_MODULES.find((m) => m.id === moduleId);
}

export function getModulesByStage(stageId: string): LearningModule[] {
  return LEARNING_MODULES.filter((m) => m.stageId === stageId);
}
