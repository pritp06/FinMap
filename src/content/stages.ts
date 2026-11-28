import type { LearningStage } from '../types';

export const LEARNING_STAGES: LearningStage[] = [
  {
    id: 'stage-1',
    number: 1,
    title: 'Understand the Basics',
    subtitle: 'Foundations of shares, market institutions, and market types',
    description:
      'Start from zero. Learn what owning a share actually means, who runs India’s stock markets (NSE, BSE, SEBI, NSDL, CDSL), and how financial markets fit together.',
    moduleIds: ['module-1', 'module-2', 'module-3'],
  },
  {
    id: 'stage-2',
    number: 2,
    title: 'Understand How It Works',
    subtitle: 'IPOs, order placement, accounts, and stockbrokers',
    description:
      'Follow the real mechanics: how companies raise money through an IPO, how buy and sell orders execute, how Bank, Trading, and Demat accounts connect, and how brokers operate.',
    moduleIds: ['module-4', 'module-5', 'module-6', 'module-7'],
  },
  {
    id: 'stage-3',
    number: 3,
    title: 'Understand Investments',
    subtitle: 'Stocks, mutual funds, SIPs, ETFs, and market indices',
    description:
      'Compare common ways Indian investors participate in equity and debt—from individual shares and market-cap tiers to mutual funds, systematic plans, ETFs, and Nifty/Sensex.',
    moduleIds: ['module-8', 'module-11', 'module-12', 'module-13'],
  },
  {
    id: 'stage-4',
    number: 4,
    title: 'Understand Company Performance',
    subtitle: 'Reading businesses and financial statements',
    description:
      'Learn how fundamental analysis examines revenue, profit margins, cash flows, balance sheets, and valuation ratios—alongside the limits of historical numbers.',
    moduleIds: ['module-9'],
  },
  {
    id: 'stage-5',
    number: 5,
    title: 'Understand Price Movements',
    subtitle: 'Charts, trends, volume, and technical concepts',
    description:
      'Demystify candlestick charts, support and resistance, trading volume, and common indicators as analytical frameworks—without myths or guarantees.',
    moduleIds: ['module-10'],
  },
  {
    id: 'stage-6',
    number: 6,
    title: 'Become a Responsible Investor',
    subtitle: 'Other products, risk management, Indian taxes, and safety',
    description:
      'Explore bonds, T-bills, REITs, InvITs, and higher-risk derivatives, then build lasting discipline around diversification, taxation concepts, scam prevention, and SEBI SCORES.',
    moduleIds: ['module-14', 'module-15'],
  },
];

export function getStageById(stageId: string): LearningStage | undefined {
  return LEARNING_STAGES.find((stage) => stage.id === stageId);
}
