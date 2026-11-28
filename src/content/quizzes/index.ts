import type { TopicQuiz } from '../../types';

export const TOPIC_QUIZZES: TopicQuiz[] = [
  {
    id: 'quiz-module-1',
    moduleId: 'module-1',
    stageId: 'stage-1',
    title: 'Stock Market Fundamentals',
    description:
      'Check your understanding of share ownership, saving vs investing vs trading, and primary vs secondary markets.',
    questions: [
      {
        id: 'qm1-1',
        prompt:
          'Why do growing companies often issue equity shares instead of borrowing exclusively from banks?',
        options: [
          'Equity capital does not require fixed monthly interest payments regardless of business conditions',
          'Bank loans are illegal for public companies in India',
          'Equity shareholders must be repaid their capital after 12 months',
          'Shares guarantee higher profits for the company',
        ],
        correctIndex: 0,
        explanation:
          'Unlike debt, equity brings in co-owners without mandatory fixed interest repayments—though founders dilute a portion of ownership.',
        conceptRef: 'Module 1 · Share Ownership',
      },
      {
        id: 'qm1-2',
        prompt:
          'Which activity focuses on building wealth over 5–20+ years by owning productive assets?',
        options: [
          'Intraday trading',
          'Long-term investing',
          'Keeping cash under a mattress',
          'Lottery participation',
        ],
        correctIndex: 1,
        explanation:
          'Long-term investing aligns with business growth and compounding over years, whereas trading targets short-term price swings.',
        conceptRef: 'Module 1 · Investing vs Trading',
      },
      {
        id: 'qm1-3',
        prompt:
          'Where does a company directly receive money from investors when issuing new shares for the first time?',
        options: ['Secondary market', 'Primary market (IPO)', 'Commodity exchange', 'Money market'],
        correctIndex: 1,
        explanation:
          'In the primary market (such as a Fresh Issue IPO), investors buy newly created shares from the company itself.',
        conceptRef: 'Module 1 · Primary vs Secondary Market',
      },
    ],
    flashcards: [
      {
        id: 'fm1-1',
        front: 'What does owning 1 equity share mean?',
        back: 'Fractional ownership in a company—sharing in long-term growth and business risk without guaranteed returns.',
      },
      {
        id: 'fm1-2',
        front: 'Primary Market vs Secondary Market',
        back: 'Primary: company issues new shares (e.g., IPO). Secondary: existing shares trade investor-to-investor on NSE/BSE.',
      },
      {
        id: 'fm1-3',
        front: 'Saving vs Investing',
        back: 'Saving keeps cash safe for short-term emergencies; investing puts capital into assets aiming to beat inflation over years.',
      },
    ],
  },
  {
    id: 'quiz-module-2',
    moduleId: 'module-2',
    stageId: 'stage-1',
    title: 'How the Indian Stock Market Works',
    description:
      'Test how NSE, BSE, SEBI, NSDL, CDSL, DPs, Clearing Corporations, RTAs, and RBI fit together.',
    questions: [
      {
        id: 'qm2-1',
        prompt: 'Which two institutions act as India’s central electronic share depositories?',
        options: ['NSE and BSE', 'NSDL and CDSL', 'SEBI and RBI', 'AMFI and RTA'],
        correctIndex: 1,
        explanation:
          'NSDL and CDSL are India’s two central depositories holding Demat shares. NSE and BSE are stock exchanges.',
        conceptRef: 'Module 2 · Depositories',
      },
      {
        id: 'qm2-2',
        prompt: 'What is a Depository Participant (DP)?',
        options: [
          'The central bank setting repo rates',
          'A SEBI-registered intermediary (bank or broker) connecting investors to NSDL or CDSL',
          'A software algorithm predicting stock prices',
          'A company issuing IPO shares',
        ],
        correctIndex: 1,
        explanation:
          'Investors cannot open Demat accounts directly with NSDL/CDSL; they access them through a DP.',
        conceptRef: 'Module 2 · DPs',
      },
      {
        id: 'qm2-3',
        prompt:
          'Who acts as the central counterparty guaranteeing that buyers get shares and sellers get money?',
        options: ['The Clearing Corporation', 'The RTA', 'The RBI Governor', 'The company’s CEO'],
        correctIndex: 0,
        explanation:
          'Clearing Corporations (like NCL and ICCL) stand between buyer and seller to guarantee settlement.',
        conceptRef: 'Module 2 · Clearing Corporations',
      },
    ],
    flashcards: [
      {
        id: 'fm2-1',
        front: 'SEBI vs RBI',
        back: 'SEBI regulates capital markets (exchanges, brokers, mutual funds, DPs). RBI regulates banks, payments, and monetary policy.',
      },
      {
        id: 'fm2-2',
        front: 'Role of an RTA',
        back: 'Maintains the company’s shareholder register, processes IPO allotments, and coordinates dividend payouts.',
      },
    ],
  },
  {
    id: 'quiz-module-3',
    moduleId: 'module-3',
    stageId: 'stage-1',
    title: 'Types of Financial Markets',
    description: 'Equity, debt, money, commodity, currency, and derivatives fundamentals.',
    questions: [
      {
        id: 'qm3-1',
        prompt:
          'How does buying a corporate bond differ fundamentally from buying an equity share?',
        options: [
          'Bondholders are lenders expecting scheduled interest; shareholders are part-owners',
          'Bonds always yield higher returns than shares',
          'Equity shares mature after 91 days',
          'There is no difference',
        ],
        correctIndex: 0,
        explanation:
          'Debt represents lending with contractual interest and maturity; equity represents ownership with residual claims.',
        conceptRef: 'Module 3 · Equity vs Debt',
      },
      {
        id: 'qm3-2',
        prompt:
          'Why are Futures and Options (derivatives) considered unsuitable for unguided beginners?',
        options: [
          'They require leverage and fixed expiry dates, magnifying losses rapidly',
          'They can only be bought once a decade',
          'They are guaranteed by SEBI',
          'They never move in price',
        ],
        correctIndex: 0,
        explanation:
          'Leverage and time decay in derivatives can wipe out capital rapidly—SEBI studies highlight widespread net losses among retail F&O traders.',
        conceptRef: 'Module 3 · Derivatives Risk',
      },
    ],
    flashcards: [
      {
        id: 'fm3-1',
        front: 'Money Market Horizon',
        back: 'Short-term borrowing/lending instruments maturing within 1 year (e.g., 91-day T-Bills).',
      },
    ],
  },
  {
    id: 'quiz-module-4',
    moduleId: 'module-4',
    title: 'IPO Mechanics & Application',
    stageId: 'stage-2',
    description: 'DRHP, price band, lot size, ASBA, investor categories, and allotment realities.',
    questions: [
      {
        id: 'qm4-1',
        prompt:
          'What is the maximum retail category application limit in a standard Indian mainboard IPO?',
        options: ['₹50,000', '₹2,00,000', '₹10,00,000', 'Unlimited'],
        correctIndex: 1,
        explanation:
          'Retail Individual Investors (RIIs) can apply up to ₹2,00,000 in an IPO. Applications above ₹2,00,000 fall under NII/HNI.',
        conceptRef: 'Module 4 · Investor Categories',
      },
      {
        id: 'qm4-2',
        prompt:
          'If a retail IPO issue is 8x oversubscribed and you apply for 5 lots, does applying for 5 lots increase your lottery chance over someone applying for 1 lot?',
        options: [
          'Yes, 5× higher probability',
          'No—under SEBI retail allotment rules in oversubscribed issues, each valid retail applicant is treated equally for 1 lot first',
          'Yes, if you use a credit card',
          'Only if you apply on the last minute',
        ],
        correctIndex: 1,
        explanation:
          'When retail demand exceeds supply, allotment aims to give at least 1 lot to as many valid applicants as possible via lottery—extra lots do not raise lottery odds.',
        conceptRef: 'Module 4 · Retail Allotment',
      },
    ],
    flashcards: [
      {
        id: 'fm4-1',
        front: 'Fresh Issue vs OFS in an IPO',
        back: 'Fresh Issue raises money for the company; Offer for Sale (OFS) pays exiting shareholders selling their stake.',
      },
      {
        id: 'fm4-2',
        front: 'What does ASBA stand for?',
        back: 'Application Supported by Blocked Amount—application funds remain blocked in your bank until allotment.',
      },
    ],
  },
  {
    id: 'quiz-module-5',
    moduleId: 'module-5',
    stageId: 'stage-2',
    title: 'Stock Trading Fundamentals',
    description:
      'Order types, bid-ask spread, circuit filters, delivery vs intraday, and T+1 settlement.',
    questions: [
      {
        id: 'qm5-1',
        prompt:
          'What happens if a buyer places a Market Order in an illiquid stock with a wide Bid-Ask spread?',
        options: [
          'The exchange cancels all trades for the day',
          'The order may fill at an unexpectedly high Ask price (slippage)',
          'The stock automatically splits 1:2',
          'Zero brokerage is guaranteed',
        ],
        correctIndex: 1,
        explanation:
          'Market orders prioritise immediate execution over price certainty—in illiquid books, a Limit Order prevents paying more than intended.',
        conceptRef: 'Module 5 · Order Types & Spread',
      },
      {
        id: 'qm5-2',
        prompt: 'What does "T+1" represent in Indian equity settlement?',
        options: [
          'Trading closes 1 hour early',
          'Shares and funds settle one business working day after the Trade Day',
          'Tax is 1% on every share',
          'Only 1 share can be traded daily',
        ],
        correctIndex: 1,
        explanation:
          'T is the Trade Day; +1 is one settlement working day later when Demat delivery completes.',
        conceptRef: 'Module 5 · Settlement Cycle',
      },
    ],
    flashcards: [
      {
        id: 'fm5-1',
        front: 'Bid vs Ask',
        back: 'Bid: highest price buyers offer. Ask: lowest price sellers demand. Gap = Bid-Ask Spread.',
      },
      {
        id: 'fm5-2',
        front: 'Circuit Limit',
        back: 'Exchange-mandated daily percentage band restricting extreme sudden moves in a stock or index.',
      },
    ],
  },
  {
    id: 'quiz-module-6',
    moduleId: 'module-6',
    stageId: 'stage-2',
    title: 'Demat, Trading & Bank Accounts',
    description: 'How the three accounts interact, PAN/KYC, DP ID/BO ID, and CAS verification.',
    questions: [
      {
        id: 'qm6-1',
        prompt:
          'Which authoritative document sent by NSDL/CDSL lets you verify all securities held under your PAN?',
        options: [
          'Consolidated Account Statement (CAS)',
          'DRHP',
          'Social media screenshot',
          'Cheque book cover',
        ],
        correctIndex: 0,
        explanation:
          'The Consolidated Account Statement (CAS) issued by depositories gives an official PAN-level view of your holdings.',
        conceptRef: 'Module 6 · CAS',
      },
    ],
    flashcards: [
      {
        id: 'fm6-1',
        front: 'Bank + Trading + Demat Trio',
        back: 'Bank holds cash; Trading account places orders; Demat account stores electronic shares.',
      },
    ],
  },
  {
    id: 'quiz-module-7',
    moduleId: 'module-7',
    stageId: 'stage-2',
    title: 'Brokers and Trading Platforms',
    description:
      'Discount vs full-service models, fee components, and objective evaluation criteria.',
    questions: [
      {
        id: 'qm7-1',
        prompt: 'How do discount brokers primarily differ from traditional full-service brokers?',
        options: [
          'Discount brokers operate outside SEBI rules',
          'Discount brokers charge low flat fees with self-directed execution instead of advisory relationship managers',
          'Full-service brokers guarantee positive stock picks',
          'Discount brokers only work offline',
        ],
        correctIndex: 1,
        explanation:
          'Both must be SEBI-registered; discount brokers lower fees by focusing on digital execution without personalised advisory.',
        conceptRef: 'Module 7 · Broker Models',
      },
    ],
    flashcards: [
      {
        id: 'fm7-1',
        front: 'Beyond Brokerage: Other Trade Costs',
        back: 'STT, exchange transaction charges, SEBI turnover fee, stamp duty, GST, and Demat DP debit charges.',
      },
    ],
  },
  {
    id: 'quiz-module-8',
    moduleId: 'module-8',
    stageId: 'stage-3',
    title: 'Stocks and Companies',
    description:
      'Market capitalisation, large/mid/small-cap tiers, dividends, splits, and bonus issues.',
    questions: [
      {
        id: 'qm8-1',
        prompt:
          'Under SEBI classifications, which rank range defines "Large-Cap" Indian companies?',
        options: [
          'Ranks 1 to 100 by full market capitalisation',
          'Any share priced above ₹1,000',
          'Ranks 251 onward',
          'Only government-owned companies',
        ],
        correctIndex: 0,
        explanation:
          'SEBI defines Large-Cap as ranks 1–100, Mid-Cap as 101–250, and Small-Cap as 251 onward by full market cap.',
        conceptRef: 'Module 8 · Market Cap Tiers',
      },
      {
        id: 'qm8-2',
        prompt: 'Does a 1:1 bonus issue double an investor’s real portfolio wealth on the ex-date?',
        options: [
          'Yes, you get free wealth instantly',
          'No—share count doubles while price adjusts to roughly half, leaving total value unchanged initially',
          'Yes, if held in CDSL',
          'Only for mid-cap companies',
        ],
        correctIndex: 1,
        explanation:
          'Bonus issues and stock splits divide the same business pie into more slices without changing company earnings.',
        conceptRef: 'Module 8 · Corporate Actions',
      },
    ],
    flashcards: [
      {
        id: 'fm8-1',
        front: 'Market Cap Formula',
        back: 'Current Share Price × Total Outstanding Shares.',
      },
    ],
  },
  {
    id: 'quiz-module-9',
    moduleId: 'module-9',
    stageId: 'stage-4',
    title: 'Fundamental Analysis',
    description:
      'Revenue, margins, operating cash flow, balance sheets, P/E, ROE, and historical limits.',
    questions: [
      {
        id: 'qm9-1',
        prompt: 'What is the fundamental accounting identity of a Balance Sheet?',
        options: [
          'Revenue = Profit + Tax',
          'Assets = Liabilities + Shareholders’ Equity',
          'Share Price = P/E × Dividend',
          'Cash Flow = Debt - Revenue',
        ],
        correctIndex: 1,
        explanation:
          'Everything a company owns (Assets) is financed either by borrowing/obligations (Liabilities) or owners’ capital (Equity).',
        conceptRef: 'Module 9 · Balance Sheet',
      },
      {
        id: 'qm9-2',
        prompt: 'Why should an investor never rely blindly on a single low P/E ratio?',
        options: [
          'Because P/E reflects past or current earnings—a business could be shrinking or carrying unsustainable debt',
          'Because high P/E stocks are always safer',
          'Because P/E only applies to mutual funds',
          'Because P/E ignores share price',
        ],
        correctIndex: 0,
        explanation:
          'A low P/E can signal a bargain OR a distressed business whose earnings are about to drop ("value trap"). Context matters.',
        conceptRef: 'Module 9 · Valuation Limits',
      },
    ],
    flashcards: [
      {
        id: 'fm9-1',
        front: 'Why check Operating Cash Flow alongside Net Profit?',
        back: 'To confirm accounting profits are converting into real cash rather than stuck in uncollected customer dues.',
      },
    ],
  },
  {
    id: 'quiz-module-10',
    moduleId: 'module-10',
    stageId: 'stage-5',
    title: 'Technical Analysis',
    description:
      'Candlesticks, support/resistance zones, volume, indicators, and responsible expectations.',
    questions: [
      {
        id: 'qm10-1',
        prompt:
          'If a candle opens at ₹150, hits ₹162 high, drops to ₹147 low, and closes at ₹158, what kind of candle is it?',
        options: [
          'Bullish candle (Close ₹158 > Open ₹150)',
          'Bearish candle',
          'Zero-volume candle',
          'Delisted candle',
        ],
        correctIndex: 0,
        explanation:
          'Whenever the closing price finishes above the opening price, the session candle is bullish.',
        conceptRef: 'Module 10 · Candlestick Anatomy',
      },
    ],
    flashcards: [
      {
        id: 'fm10-1',
        front: 'Can any chart pattern guarantee future prices?',
        back: 'No. Technical patterns highlight probabilities from past price/volume behaviour and can fail at any time.',
      },
    ],
  },
  {
    id: 'quiz-module-11',
    moduleId: 'module-11',
    stageId: 'stage-3',
    title: 'Mutual Funds',
    description:
      'AMCs, NAV myths, expense ratios, exit loads, Riskometer, and active vs passive funds.',
    questions: [
      {
        id: 'qm11-1',
        prompt: 'What is an Index Mutual Fund?',
        options: [
          'A fund that guarantees fixed 12% returns',
          'A passive fund that mirrors a market index like Nifty 50 at a low expense ratio',
          'An account used only for IPO applications',
          'A short-term savings account',
        ],
        correctIndex: 1,
        explanation:
          'Passive index funds replicate a chosen benchmark index in proportion, avoiding active stock-picking costs.',
        conceptRef: 'Module 11 · Active vs Passive',
      },
    ],
    flashcards: [
      {
        id: 'fm11-1',
        front: 'Why is a ₹10 NAV not "cheaper" than a ₹100 NAV?',
        back: 'Growth depends on percentage portfolio return, not unit price.',
      },
    ],
  },
  {
    id: 'quiz-module-12',
    moduleId: 'module-12',
    stageId: 'stage-3',
    title: 'SIP, Compounding & ETFs',
    description:
      'Compounding mechanics, rupee-cost averaging limits, and ETF vs mutual fund trade-offs.',
    questions: [
      {
        id: 'qm12-1',
        prompt: 'Which limitation applies to Rupee-Cost Averaging via SIP?',
        options: [
          'It cannot guarantee profits if the underlying investment declines over your holding period',
          'It only works on Mondays',
          'It blocks you from redeeming units forever',
          'It requires buying whole shares on BSE only',
        ],
        correctIndex: 0,
        explanation:
          'SIPs smooth entry prices during fluctuations, but equity market risk still applies—if market value drops below average cost, losses occur.',
        conceptRef: 'Module 12 · Rupee-Cost Averaging Limits',
      },
    ],
    flashcards: [
      {
        id: 'fm12-1',
        front: 'ETF vs Index Mutual Fund',
        back: 'ETFs trade live on exchanges requiring a Demat account and liquidity checks; mutual funds transact once daily at end-of-day NAV.',
      },
    ],
  },
  {
    id: 'quiz-module-13',
    moduleId: 'module-13',
    stageId: 'stage-3',
    title: 'Stock Market Indices',
    description: 'Nifty 50, Sensex, free-float weighting, and benchmarking.',
    questions: [
      {
        id: 'qm13-1',
        prompt: 'How many companies are included in the BSE Sensex and NSE Nifty 50 respectively?',
        options: ['30 and 50', '50 and 100', '100 and 500', '10 and 20'],
        correctIndex: 0,
        explanation:
          'Sensex tracks 30 major BSE-listed companies; Nifty 50 tracks 50 major NSE-listed companies.',
        conceptRef: 'Module 13 · Benchmark Indices',
      },
    ],
    flashcards: [
      {
        id: 'fm13-1',
        front: 'What does "free-float" mean in index weighting?',
        back: 'Counting only shares readily available for public trading, excluding locked-in promoter holdings.',
      },
    ],
  },
  {
    id: 'quiz-module-14',
    moduleId: 'module-14',
    stageId: 'stage-6',
    title: 'Other Investment Products',
    description: 'G-Secs, T-Bills, corporate bonds, REITs, InvITs, commodities, and derivatives.',
    questions: [
      {
        id: 'qm14-1',
        prompt: 'What do REITs and InvITs primarily offer investors?',
        options: [
          'Fractional participation in income-generating real estate or infrastructure assets',
          'Guaranteed intraday stock tips',
          'Tax-free cryptocurrency mining',
          'Zero-risk bank deposits',
        ],
        correctIndex: 0,
        explanation:
          'REITs (Real Estate) and InvITs (Infrastructure) distribute most net cash flows from commercial properties or infrastructure assets to unitholders.',
        conceptRef: 'Module 14 · REITs & InvITs',
      },
    ],
    flashcards: [
      {
        id: 'fm14-1',
        front: 'G-Secs vs Corporate Bonds',
        back: 'G-Secs carry sovereign backing from the Government of India; corporate bonds carry the issuing company’s credit risk.',
      },
    ],
  },
  {
    id: 'quiz-module-15',
    moduleId: 'module-15',
    stageId: 'stage-6',
    title: 'Risks, Taxation & Investor Safety',
    description:
      'Risk types, diversification, Indian capital gains concepts, scam awareness, and SEBI SCORES.',
    questions: [
      {
        id: 'qm15-1',
        prompt:
          'Someone invites you to a WhatsApp "institutional stock group" promising 8% guaranteed weekly returns if you transfer via UPI to a personal account. What should you do?',
        options: [
          'Send a small test amount first',
          'Recognise it as a classic impersonation scam—never transfer funds and verify intermediaries only via sebi.gov.in',
          'Share your Demat TPIN so they can trade for you',
          'Take a personal loan to join faster',
        ],
        correctIndex: 1,
        explanation:
          'No legitimate SEBI-registered entity guarantees fixed equity returns or collects funds via personal UPI accounts.',
        conceptRef: 'Module 15 · Scam Prevention',
      },
      {
        id: 'qm15-2',
        prompt: 'Why is diversification effective against Concentration Risk?',
        options: [
          'It spreads exposure across varied companies and assets so one company’s collapse hurts less',
          'It eliminates all market fluctuations permanently',
          'It avoids paying any brokerage',
          'It doubles dividends automatically',
        ],
        correctIndex: 0,
        explanation:
          'Diversification reduces company-specific and sector-specific concentration risk, though broad market risk still remains.',
        conceptRef: 'Module 15 · Diversification',
      },
    ],
    flashcards: [
      {
        id: 'fm15-1',
        front: 'Where to escalate unresolved Indian securities complaints?',
        back: 'SEBI SCORES (SEBI Complaints Redress System) and SMART ODR after raising with your intermediary.',
      },
    ],
  },
];

export function getQuizById(quizId: string): TopicQuiz | undefined {
  return TOPIC_QUIZZES.find((q) => q.id === quizId);
}
