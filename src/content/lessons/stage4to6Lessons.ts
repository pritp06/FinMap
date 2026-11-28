import type { Lesson } from '../../types';

export const STAGE_4_TO_6_LESSONS: Lesson[] = [
  {
    id: 'lesson-9-1',
    moduleId: 'module-9',
    title: 'Reading a Business: Revenue, Profit Margins & Cash Flow',
    summary:
      'Look past headline share prices into the Income Statement and Cash Flow Statement—why accounting profit and actual cash flow are both vital.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l9-1-text',
        type: 'text',
        heading: 'From Top-Line Sales to Real Cash in the Bank',
        paragraphs: [
          'Fundamental analysis asks: "Is this a healthy, durable business, and is its share price reasonable compared to its earnings?" Three lines on financial statements tell a clear story:',
        ],
        bullets: [
          'Revenue (Top Line): Total money earned from selling goods or services before deducting costs.',
          'Operating Profit & Margin: Profit left after day-to-day operating costs (raw materials, salaries), showing core business efficiency.',
          'Net Profit (Bottom Line): Profit remaining after interest, depreciation, and taxes.',
          'Cash Flow from Operations (CFO): Actual cash collected from customers minus cash paid out. Profit on paper without cash collection can signal trouble.',
        ],
      },
      {
        id: 'l9-1-example',
        type: 'example',
        heading: 'Illustrative Financial Snapshot: Malabar Cycles Ltd.',
        badge: 'Fictional Illustrative Example',
        narrative: 'Comparing two years of a fictional bicycle manufacturer:',
        breakdown: [
          { label: 'Annual Revenue', value: '₹400 crore' },
          { label: 'Operating Profit (15% margin)', value: '₹60 crore' },
          { label: 'Net Profit (after interest & tax)', value: '₹38 crore' },
          {
            label: 'Operating Cash Flow',
            value: '₹36 crore (close to net profit — healthy cash conversion)',
          },
        ],
      },
      {
        id: 'l9-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-9-1',
          prompt:
            'Why do fundamental analysts compare Net Profit against Cash Flow from Operations?',
          options: [
            'To verify that reported accounting profits are turning into real cash rather than sitting uncollected',
            'Because Cash Flow is used to calculate Nifty 50 daily points',
            'Because Net Profit does not include revenue',
            'To predict tomorrow’s exact opening price',
          ],
          correctIndex: 0,
          explanation:
            'Accounting profits can include credit sales not yet collected. Healthy Operating Cash Flow confirms the business actually collects cash.',
        },
      },
    ],
    relatedLessonIds: ['lesson-9-2', 'lesson-8-1'],
    glossaryTermIds: ['revenue', 'operating-cash-flow', 'pe-ratio'],
  },
  {
    id: 'lesson-9-2',
    moduleId: 'module-9',
    title: 'Balance Sheet Basics, Valuation Ratios & Qualitative Factors',
    summary:
      'Understand assets, liabilities, Debt-to-Equity, P/E, ROE, competitive moats, and why historical statements never guarantee tomorrow.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l9-2-text',
        type: 'text',
        heading: 'Balance Sheet & Introductory Ratios',
        paragraphs: [
          'While an Income Statement covers a quarter or year, the Balance Sheet is a snapshot on one date: Assets (what the company owns) = Liabilities (what it owes) + Shareholders’ Equity (owners’ net stake).',
        ],
        bullets: [
          'Debt-to-Equity Ratio: Compares total borrowing to shareholders’ equity. Very high debt increases risk during slowdowns.',
          'P/E Ratio (Price-to-Earnings): Share Price ÷ Earnings Per Share (EPS). Helps compare how much the market pays per ₹1 of annual profit—always compare within the same industry.',
          'ROE (Return on Equity): Net Profit ÷ Shareholders’ Equity. Measures how efficiently the business uses owners’ capital.',
          'Qualitative Factors: Management integrity, brand trust, switching costs, and regulatory stability matter just as much as ratios.',
        ],
      },
      {
        id: 'l9-2-callout',
        type: 'callout',
        variant: 'caution',
        heading: 'Limits of Historical Financial Information',
        body: 'Financial statements are backward-looking—they show how a company performed in the past, not what competitors, technology shifts, or recessions will do next. Never treat a single ratio like a low P/E as an automatic "buy" signal.',
      },
      {
        id: 'l9-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-9-2',
          prompt:
            'Which ratio compares a company’s share price to its annual profit per share (EPS)?',
          options: [
            'Debt-to-Equity Ratio',
            'Price-to-Earnings (P/E) Ratio',
            'Expense Ratio',
            'Exit Load',
          ],
          correctIndex: 1,
          explanation:
            'P/E Ratio = Share Price divided by Earnings Per Share (EPS). It must always be interpreted alongside growth, debt, and industry context.',
        },
      },
    ],
    relatedLessonIds: ['lesson-9-1', 'lesson-10-1'],
    glossaryTermIds: ['pe-ratio', 'balance-sheet', 'roe'],
  },
  {
    id: 'lesson-10-1',
    moduleId: 'module-10',
    title: 'Candlestick Charts, Timeframes & Price Action',
    summary:
      'Learn how to read Open, High, Low, and Close inside a single candlestick and how timeframes change what a chart shows.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l10-1-def',
        type: 'definition',
        term: 'Candlestick (OHLC)',
        summary:
          'A visual bar summarising four prices in one timeframe: Open, High, Low, and Close. The thick "body" spans Open to Close; thin "wicks" mark the session High and Low.',
        everyday:
          'Instead of reading four separate numbers in a table, a candlestick draws a rectangle between where the price started and finished, with lines showing the highest and lowest points reached.',
      },
      {
        id: 'l10-1-text',
        type: 'text',
        heading: 'Bullish vs Bearish Candles & Accessibility Note',
        paragraphs: [
          'When Close is higher than Open, the candle is bullish (commonly shaded green or hollow); when Close is below Open, it is bearish (commonly shaded red/rust or solid). Good charts pair colour with direction/labels rather than relying on colour alone.',
          'Timeframes matter: a 5-minute candle reflects short intraday noise, whereas a daily or weekly candle reflects broader buying and selling pressure over days or months.',
        ],
      },
      {
        id: 'l10-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-10-1',
          prompt: 'In a candlestick chart, what do the upper and lower wicks (shadows) represent?',
          options: [
            'The company’s annual revenue and debt',
            'The highest and lowest prices traded during that candle’s timeframe',
            'SEBI’s circuit limits',
            'Dividend payout dates',
          ],
          correctIndex: 1,
          explanation:
            'The candle body covers Open to Close, while the wicks extend to the highest and lowest traded prices in that period.',
        },
      },
    ],
    relatedLessonIds: ['lesson-10-2', 'lesson-5-1'],
    glossaryTermIds: ['candlestick', 'support-resistance', 'volume'],
  },
  {
    id: 'lesson-10-2',
    moduleId: 'module-10',
    title: 'Support, Resistance, Volume & Limits of Technical Analysis',
    summary:
      'Explore price zones, volume confirmation, moving averages as educational tools—and why patterns never promise future prices.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l10-2-text',
        type: 'text',
        heading: 'Support, Resistance, Volume & Moving Averages',
        paragraphs: [
          'Support is a price zone where buying interest has previously slowed or reversed declines. Resistance is a price zone where selling pressure has previously capped advances. Treat them as approximate zones—never exact magic lines.',
          'Volume counts how many shares changed hands during a candle. Price moves backed by healthy volume reflect wider market participation than moves on thin volume. Common indicators like Simple Moving Averages (SMA) smooth past prices to visualise trends—they lag price rather than predict it.',
        ],
      },
      {
        id: 'l10-2-callout',
        type: 'callout',
        variant: 'caution',
        heading: 'No Pattern Guarantees Future Prices',
        body: 'Technical patterns describe historical crowd behaviour and probabilities—they break frequently when earnings surprises, policy changes, or global shocks arrive. Never treat chart patterns as guaranteed profit signals.',
      },
      {
        id: 'l10-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-10-2',
          prompt:
            'Which statement best reflects a responsible understanding of technical indicators like Moving Averages?',
          options: [
            'They predict future prices with 100% certainty',
            'They summarise past price data to help visualise trends and context, with no guarantee of future outcomes',
            'They replace the need to understand what a company does',
            'They are regulated guarantees set by NSE',
          ],
          correctIndex: 1,
          explanation:
            'Indicators like moving averages are derived from historical price/volume data—they lag price and offer context, not certainty.',
        },
      },
    ],
    relatedLessonIds: ['lesson-10-1', 'lesson-9-2'],
    glossaryTermIds: ['support-resistance', 'volume', 'candlestick'],
  },
  {
    id: 'lesson-14-1',
    moduleId: 'module-14',
    title: 'Bonds, T-Bills, REITs, InvITs, Commodities & Derivatives',
    summary:
      'Broaden your map beyond shares: fixed-income government debt, real-estate and infrastructure trusts, commodities, and high-risk derivatives.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l14-1-text',
        type: 'text',
        heading: 'Beyond Equities: Debt, Income Trusts & Higher-Risk Segments',
        paragraphs: [
          'A balanced financial education covers non-equity products and how their risks differ:',
        ],
        bullets: [
          'Government Securities (G-Secs) & Treasury Bills (T-Bills): Debt issued by the Government of India. T-Bills mature within 91, 182, or 364 days at a discount; G-Secs run for years and pay periodic coupon interest.',
          'Corporate Bonds: Debt issued by companies; carry credit/default risk alongside interest-rate sensitivity.',
          'REITs & InvITs: Real Estate Investment Trusts and Infrastructure Investment Trusts—listed vehicles holding income-generating offices, malls, highways, or power lines that distribute a major portion of cash flows to unit holders.',
          'Commodities: Gold, silver, energy, and agricultural goods—price-driven by global supply/demand, often accessed via Sovereign Gold Bonds, Gold ETFs, or exchange contracts.',
          'Derivatives (Futures & Options): Leveraged contracts with fixed expiry dates; primarily built for institutional hedging and carry high loss risk for inexperienced individuals.',
        ],
      },
      {
        id: 'l14-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-14-1',
          prompt: 'What is a Treasury Bill (T-Bill) in India?',
          options: [
            'A long-term equity share in a tech startup',
            'A short-term debt instrument issued by the Government of India maturing in under one year',
            'A real-estate rental trust',
            'An intraday stock trading margin facility',
          ],
          correctIndex: 1,
          explanation:
            'T-Bills are short-term sovereign money-market instruments (91, 182, or 364 days) issued by the Government of India via RBI auctions.',
        },
      },
    ],
    relatedLessonIds: ['lesson-3-1', 'lesson-15-1'],
    glossaryTermIds: ['bond', 'reit', 'derivatives'],
  },
  {
    id: 'lesson-15-1',
    moduleId: 'module-15',
    title: 'Investment Risks, Diversification & Indian Taxation Concepts',
    summary:
      'Learn the four major risks every investor faces, why diversification spreads risk, and the core structure of Indian equity capital gains taxation.',
    readingTimeMinutes: 8,
    lastReviewed: '2026-11-28',
    reviewNote:
      'Tax rates and holding-period rules are date-sensitive and change with Indian Finance Acts. Verify current Income Tax rules or consult a Chartered Accountant before filing.',
    sections: [
      {
        id: 'l15-1-text1',
        type: 'text',
        heading: 'Four Core Risks Every Investor Faces',
        paragraphs: ['Risk is not just price dropping tomorrow—it takes multiple forms:'],
        bullets: [
          'Market Risk: Overall market declines affecting almost all stocks during recessions or shocks.',
          'Concentration Risk: Putting too much money into one stock, one sector, or one employer.',
          'Liquidity Risk: Difficulty selling an asset quickly without accepting a steep price cut.',
          'Inflation Risk: Rising cost of living slowly eroding the real purchasing power of safe, low-return cash.',
        ],
      },
      {
        id: 'l15-1-text2',
        type: 'text',
        heading: 'Diversification & Indian Capital Gains Concepts',
        paragraphs: [
          'Diversification spreads capital across different companies, sectors, and asset classes (such as equity + debt) so a single setback does not derail your entire plan.',
          'In India, profits earned when selling listed equity shares or equity mutual funds are termed Capital Gains—classified by holding period into Short-Term Capital Gains (STCG, generally held up to 12 months) and Long-Term Capital Gains (LTCG, held over 12 months). Dividends are generally added to taxable income and taxed at your income slab. Because Finance Acts periodically revise tax rates and exemption thresholds, always verify current statutory rules before acting.',
        ],
      },
      {
        id: 'l15-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-15-1',
          prompt:
            'Which risk describes money sitting in a low-interest account losing real purchasing power as everyday prices rise?',
          options: [
            'Concentration Risk',
            'Inflation Risk',
            'Settlement Risk',
            'Currency Conversion Risk',
          ],
          correctIndex: 1,
          explanation:
            'Inflation risk is the gradual loss of purchasing power when your money grows slower than the rising cost of goods and services.',
        },
      },
    ],
    relatedLessonIds: ['lesson-15-2', 'lesson-14-1'],
    glossaryTermIds: ['diversification', 'inflation-risk', 'capital-gains'],
  },
  {
    id: 'lesson-15-2',
    moduleId: 'module-15',
    title: 'Investor Safety, Scam Prevention & SEBI SCORES',
    summary:
      'Spot impersonation scams, fake tip groups, and guaranteed-return traps—plus how to verify SEBI registration and use the SEBI SCORES grievance portal.',
    readingTimeMinutes: 7,
    lastReviewed: '2026-11-28',
    reviewNote:
      'Regulatory portals and grievance procedures are subject to periodic SEBI updates. Always confirm links directly via sebi.gov.in.',
    sections: [
      {
        id: 'l15-2-callout',
        type: 'callout',
        variant: 'caution',
        heading: 'Red Flags of Common Indian Market Scams',
        body: 'Protect yourself and family members by spotting these classic warning signs immediately:',
        items: [
          'Promises of "guaranteed daily or monthly returns" (e.g., 5% a week) in the stock market—no legitimate equity investment can guarantee returns.',
          'WhatsApp/Telegram "VIP stock tip" or "institutional block trade" groups impersonating known brokers or foreign funds.',
          'Requests to install remote screen-sharing apps or transfer funds to personal UPI IDs instead of SEBI-compliant exchange/clearing bank routes.',
          'Fake clone trading apps downloaded as APK files outside official app stores.',
        ],
      },
      {
        id: 'l15-2-steps',
        type: 'steps',
        heading: 'How to Verify Information & Seek Official Redressal',
        steps: [
          {
            title: '1. Verify SEBI Registration',
            detail:
              'Check any broker, Investment Adviser (IA), or Research Analyst (RA) registration number on SEBI’s official website (sebi.gov.in) before engaging.',
          },
          {
            title: '2. Raise Issues First with the Intermediary',
            detail:
              'Contact your broker, DP, or AMC’s designated grievance officer and save your ticket number and screenshots.',
          },
          {
            title: '3. Escalate via SEBI SCORES & SMART ODR',
            detail:
              'If unresolved, file a formal complaint on SEBI’s centralised SCORES (SEBI Complaints Redress System) portal or SMART ODR online dispute resolution platform.',
          },
        ],
      },
      {
        id: 'l15-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-15-2',
          prompt: 'What is SEBI SCORES?',
          options: [
            'A stock-picking leaderboard for intraday traders',
            'SEBI’s official centralised online system for investors to lodge and track complaints against regulated market intermediaries',
            'A credit score calculated by NSDL',
            'A guaranteed-return mutual fund scheme',
          ],
          correctIndex: 1,
          explanation:
            'SCORES stands for SEBI Complaints Redress System—the official web-based grievance redressal platform for Indian securities investors.',
        },
      },
    ],
    relatedLessonIds: ['lesson-15-1', 'lesson-7-1'],
    glossaryTermIds: ['sebi-scores', 'sebi', 'kyc'],
  },
];
