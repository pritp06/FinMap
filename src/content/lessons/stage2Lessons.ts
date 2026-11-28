import type { Lesson } from '../../types';

export const STAGE_2_LESSONS: Lesson[] = [
  {
    id: 'lesson-4-1',
    moduleId: 'module-4',
    title: 'IPO Fundamentals: Why Companies Go Public & Reading DRHP/RHP',
    summary:
      'Step inside an Initial Public Offering: Fresh Issue vs Offer for Sale, Draft Red Herring Prospectus, price band, and lot size.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l4-1-def',
        type: 'definition',
        term: 'IPO (Initial Public Offering)',
        summary:
          'The first time a private company offers its shares to the general public so its shares can be listed and traded on a stock exchange like NSE or BSE.',
        everyday:
          'Until an IPO, only founders, employees, or early venture investors can own shares. After an IPO, any investor with a Demat account can buy or sell them on the exchange.',
      },
      {
        id: 'l4-1-text',
        type: 'text',
        heading: 'DRHP, RHP, Fresh Issue, and Offer for Sale (OFS)',
        paragraphs: [
          'Before launching an IPO, a company must file a Draft Red Herring Prospectus (DRHP) with SEBI. The DRHP discloses the company’s business model, financials, promoter background, risks, and how it plans to use the funds. Once dates and final terms are set, the updated Red Herring Prospectus (RHP) is published.',
          'An IPO can have two parts: a Fresh Issue (new shares are created and money goes into the company for expansion or debt repayment) and an Offer for Sale or OFS (existing promoters or early investors sell some of their shares, so proceeds go to those sellers rather than the company).',
        ],
      },
      {
        id: 'l4-1-example',
        type: 'example',
        heading: 'Illustrative IPO Terms: Konkan Solar Components Ltd.',
        badge: 'Fictional Illustrative Example',
        narrative:
          'Konkan Solar announces a book-built IPO with a price band of ₹285–₹300 per share and a market lot of 50 shares.',
        breakdown: [
          { label: 'Price Band', value: '₹285 (floor) to ₹300 (cap)' },
          { label: 'Lot Size', value: '50 shares minimum (must bid in multiples of 50)' },
          { label: '1 Lot Application at Cut-off (₹300)', value: '50 × ₹300 = ₹15,000' },
          {
            label: 'Max Retail Application Limit',
            value: 'Up to ₹2,00,000 (here, max 13 lots = ₹1,95,000)',
          },
        ],
      },
      {
        id: 'l4-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-4-1',
          prompt:
            'In an IPO, if the issue consists purely of an Offer for Sale (OFS), who receives the money paid by IPO applicants?',
          options: [
            'The company’s factory expansion account',
            'Existing shareholders/promoters selling their stake',
            'SEBI as an IPO fee',
            'The Reserve Bank of India',
          ],
          correctIndex: 1,
          explanation:
            'In an Offer for Sale (OFS), existing shareholders sell their existing shares to the public. Only a Fresh Issue brings new capital into the company.',
        },
      },
    ],
    relatedLessonIds: ['lesson-4-2', 'lesson-1-2'],
    glossaryTermIds: ['ipo', 'drhp', 'lot-size'],
  },
  {
    id: 'lesson-4-2',
    moduleId: 'module-4',
    title: 'IPO Categories, ASBA / UPI Mandates, Allotment & Listing',
    summary:
      'How retail, NII, and QIB quotas work, why ASBA keeps your money in your own bank until allotment, and why applying never guarantees shares.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l4-2-steps',
        type: 'steps',
        heading: 'How an Indian IPO Application Flows',
        steps: [
          {
            title: '1. Investor Categories',
            detail:
              'Shares are split into buckets: Qualified Institutional Buyers (QIBs like mutual funds & banks), Non-Institutional Investors (NIIs / HNIs applying above ₹2 lakh), and Retail Individual Investors (RIIs applying up to ₹2 lakh).',
          },
          {
            title: '2. ASBA & UPI Mandate',
            detail:
              'Under ASBA (Application Supported by Blocked Amount), your application money stays inside your bank account—merely blocked (lien-marked)—and continues earning bank interest until allotment is finalised.',
          },
          {
            title: '3. Basis of Allotment',
            detail:
              'If the retail bucket is oversubscribed (say 10x), a computerised lottery assigns 1 lot each to selected applicants. Applying for more lots does not increase retail lottery odds once oversubscribed.',
          },
          {
            title: '4. Credit to Demat & Listing Day',
            detail:
              'Successful applicants get shares credited to their Demat account; unallotted applicants have their blocked funds released. Shares then list on NSE/BSE, where the listing price can open above, at, or below the issue price.',
          },
        ],
      },
      {
        id: 'l4-2-callout',
        type: 'callout',
        variant: 'caution',
        heading: 'No Guarantee of Allotment or Listing Gains',
        body: 'Oversubscribed IPOs leave many applicants with zero shares, and even allotted IPOs can list below their issue price if market sentiment shifts or valuations were stretched.',
      },
      {
        id: 'l4-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-4-2',
          prompt:
            'Under the ASBA (Application Supported by Blocked Amount) mechanism, what happens to your application money before allotment?',
          options: [
            'It is permanently transferred to the company on Day 1',
            'It stays blocked in your own bank account and is debited only if shares are allotted',
            'It is converted into cash by your broker',
            'It is locked for 3 years regardless of allotment',
          ],
          correctIndex: 1,
          explanation:
            'ASBA keeps funds blocked inside your bank account until allotment. If you do not receive shares, the block is simply lifted.',
        },
      },
    ],
    relatedLessonIds: ['lesson-4-1', 'lesson-6-1'],
    glossaryTermIds: ['asba', 'ipo', 'rta'],
  },
  {
    id: 'lesson-5-1',
    moduleId: 'module-5',
    title: 'Orders, Bid-Ask Spread, Liquidity and Circuit Limits',
    summary:
      'Learn how buy and sell orders meet on the order book, why Market and Limit orders behave differently, and how circuit limits pause extreme swings.',
    readingTimeMinutes: 9,
    sections: [
      {
        id: 'l5-1-comp',
        type: 'comparison',
        heading: 'Market Order vs Limit Order',
        leftLabel: 'Market Order',
        rightLabel: 'Limit Order',
        rows: [
          {
            dimension: 'What You Specify',
            left: 'Quantity only ("buy/sell right now at the best available price")',
            right: 'Quantity AND maximum buy price (or minimum sell price)',
          },
          {
            dimension: 'Execution Certainty',
            left: 'High (executes immediately if liquidity exists)',
            right: 'Not guaranteed (waits until market reaches your price)',
          },
          {
            dimension: 'Price Certainty',
            left: 'Lower—can suffer slippage in thinly traded stocks',
            right: 'High—never fills worse than your limit price',
          },
        ],
      },
      {
        id: 'l5-1-text',
        type: 'text',
        heading: 'Bid, Ask, Spread, Liquidity, Volatility & Circuit Limits',
        paragraphs: [
          'On an exchange order book, the Bid is the highest price buyers are currently willing to pay, and the Ask (or Offer) is the lowest price sellers are currently willing to accept. The gap between them is the Bid-Ask Spread.',
          'High liquidity means many buyers and sellers are active with a tight spread (e.g., ₹500.00 bid / ₹500.05 ask), making orders easy to fill smoothly. Low liquidity means wide spreads and higher volatility (sharp, unpredictable price jumps).',
          'To curb panic or sudden manipulation, Indian exchanges apply Price Bands / Circuit Limits (such as 5%, 10%, or 20% daily bands on eligible stocks, and index-wide market circuit breakers at 10%, 15%, and 20%).',
        ],
      },
      {
        id: 'l5-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-5-1',
          prompt:
            'You want to buy a thinly traded stock only if its price is ₹120 or lower. Which order type protects your maximum buy price?',
          options: [
            'Market Order',
            'Limit Order at ₹120',
            'After-Market Market Order',
            'Blank Order',
          ],
          correctIndex: 1,
          explanation:
            'A Limit Order specifies the exact ceiling price you are willing to pay (₹120 or better). A Market Order fills immediately at whatever Ask price is available, even if much higher.',
        },
      },
    ],
    relatedLessonIds: ['lesson-5-2', 'lesson-2-2'],
    glossaryTermIds: ['market-order', 'limit-order', 'bid-ask-spread', 'circuit-limit'],
  },
  {
    id: 'lesson-5-2',
    moduleId: 'module-5',
    title: 'Intraday vs Delivery, Trade Charges & T+1 Settlement',
    summary:
      'See how long-term delivery trades differ from same-day intraday trades, what statutory costs apply in India, and how T+1 settlement completes.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l5-2-comp',
        type: 'comparison',
        heading: 'Delivery vs Intraday Trading',
        leftLabel: 'Delivery (CNC)',
        rightLabel: 'Intraday (MIS)',
        rows: [
          {
            dimension: 'Holding Period',
            left: 'Overnight or for years—shares enter your Demat account',
            right: 'Bought and sold on the same market day before closing',
          },
          {
            dimension: 'Capital Needed',
            left: 'Full value of the shares you purchase',
            right: 'Often uses intraday margin, magnifying both gains and losses',
          },
          {
            dimension: 'Who Uses It',
            left: 'Long-term investors and swing participants',
            right: 'Active short-term traders (high risk for beginners)',
          },
        ],
      },
      {
        id: 'l5-2-text',
        type: 'text',
        heading: 'Conceptual Breakdown of Charges & T+1 Settlement',
        paragraphs: [
          'Every stock trade in India includes more than just the broker’s fee. You also see statutory and market-infrastructure charges such as Securities Transaction Tax (STT), exchange transaction fees, SEBI turnover fees, stamp duty (on buys), and Goods & Services Tax (GST) on brokerage/service charges.',
          'India follows a T+1 settlement cycle for equities ("T" = Trade Day, "+1" = next business working day). If you buy shares for delivery on Monday, the Clearing Corporation and Depository settle shares into your Demat account by Tuesday (assuming Tuesday is a settlement working day).',
        ],
      },
      {
        id: 'l5-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-5-2',
          prompt:
            'Under India’s T+1 equity settlement cycle, if you buy delivery shares on a normal Wednesday, when do they typically settle into your Demat account?',
          options: [
            'Same second instantaneously before market close',
            'On Thursday (one business day later, T+1)',
            'After 30 calendar days',
            'Only after the company declares a dividend',
          ],
          correctIndex: 1,
          explanation:
            'T+1 stands for Trade Day plus 1 business working day. India moved to T+1 equity settlement to make settlement faster and reduce counterparty risk.',
        },
      },
    ],
    relatedLessonIds: ['lesson-5-1', 'lesson-6-1'],
    glossaryTermIds: ['t-plus-1', 'intraday', 'delivery'],
  },
  {
    id: 'lesson-6-1',
    moduleId: 'module-6',
    title: 'Demat, Trading & Bank Accounts: How the Trio Works',
    summary:
      'Demystify why Indian investors need three linked accounts, what KYC, PAN, DP ID and BO ID mean, and how CAS helps verify holdings.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l6-1-diagram',
        type: 'diagram',
        heading: 'The Three-Account System in India',
        caption:
          'Money stays in your Bank Account, orders pass through Trading, and shares rest in Demat.',
        nodes: [
          {
            label: 'Bank Account',
            role: 'Holds Money (INR)',
            detail:
              'Funds transfers in via UPI/NEFT/NetBanking to buy shares, and receives sale proceeds and dividends.',
          },
          {
            label: 'Trading Account',
            role: 'Places Buy/Sell Orders',
            detail:
              'Opened with a SEBI-registered broker. Acts as the bridge converting your instructions into NSE/BSE orders.',
          },
          {
            label: 'Demat Account',
            role: 'Holds Electronic Shares',
            detail:
              'Maintained at NSDL or CDSL through your DP. Identified by a 16-character ID combining DP ID and BO ID (Beneficial Owner ID).',
          },
        ],
      },
      {
        id: 'l6-1-text',
        type: 'text',
        heading: 'KYC, PAN, CAS & Account Hygiene',
        paragraphs: [
          'Opening these accounts requires KYC (Know Your Customer) verification and a valid PAN (Permanent Account Number), which is mandatory across Indian securities markets.',
          'Every month in which you transact (or half-yearly otherwise), NSDL/CDSL send a Consolidated Account Statement (CAS) summarising all shares and mutual fund units linked to your PAN. Always reconcile your CAS against your broker app—your depository statement is the authoritative record.',
        ],
        bullets: [
          'Never share your Demat TPIN, OTPs, login password, or CDSL/NSDL authorisation codes with anyone—even someone claiming to be from a broker.',
          'Enable two-factor authentication (2FA) and review SMS/email alerts from NSE, BSE, NSDL, and CDSL.',
        ],
      },
      {
        id: 'l6-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-6-1',
          prompt:
            'Which account actually stores your electronic shares after a delivery purchase settles?',
          options: ['Savings Bank Account', 'Trading Account', 'Demat Account', 'UPI Wallet'],
          correctIndex: 2,
          explanation:
            'Your Bank Account holds cash, your Trading Account places orders on exchanges, and your Demat Account (at NSDL or CDSL via a DP) holds your shares.',
        },
      },
    ],
    relatedLessonIds: ['lesson-2-2', 'lesson-7-1'],
    glossaryTermIds: ['demat-account', 'trading-account', 'cas', 'kyc'],
  },
  {
    id: 'lesson-7-1',
    moduleId: 'module-7',
    title: 'Stockbrokers & Platforms: Evaluating Providers Objectively',
    summary:
      'Compare full-service and discount brokers, understand fee schedules, and learn neutral questions to ask without falling for promotional hype.',
    readingTimeMinutes: 6,
    sections: [
      {
        id: 'l7-1-comp',
        type: 'comparison',
        heading: 'Full-Service vs Discount Brokers',
        leftLabel: 'Full-Service Broker',
        rightLabel: 'Discount Broker',
        rows: [
          {
            dimension: 'Typical Fee Model',
            left: 'Percentage of trade value (e.g., 0.2%–0.5% on delivery)',
            right: 'Flat fee per order (e.g., ₹0–₹20) or low flat plans',
          },
          {
            dimension: 'Extra Services',
            left: 'Advisory desks, research reports, relationship managers, branch support',
            right: 'Self-directed digital execution; minimal or no personalised advice',
          },
          {
            dimension: 'Trade-offs',
            left: 'Higher cost; advisory quality varies and conflicts of interest can exist',
            right: 'Lower cost, but investors must make their own informed decisions',
          },
        ],
      },
      {
        id: 'l7-1-text',
        type: 'text',
        heading: 'Questions to Ask Before Choosing Any Broker',
        paragraphs: [
          'FinMap does not endorse or recommend specific brokers. Instead, use these objective checks when evaluating any SEBI-registered intermediary:',
        ],
        bullets: [
          'Is the broker actively registered with SEBI and a member of NSE/BSE? Verify directly on SEBI’s official intermediary directory.',
          'What is the total cost—including account opening, Annual Maintenance Charges (AMC), Demat debit charges (DP charges), and brokerage?',
          'How reliable are order execution, customer support, and grievance resolution during busy market hours?',
          'Do they keep client funds and securities segregated in line with SEBI rules?',
        ],
      },
      {
        id: 'l7-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-7-1',
          prompt:
            'What is the most important first check before opening an account with any stockbroking platform in India?',
          options: [
            'Whether they advertise guaranteed returns on social media',
            'Whether the firm holds an active SEBI registration and exchange membership',
            'Whether their app uses bright animations',
            'Whether a friend received a referral bonus',
          ],
          correctIndex: 1,
          explanation:
            'Always verify active SEBI registration and exchange membership before trusting any intermediary with funds or KYC documents.',
        },
      },
    ],
    relatedLessonIds: ['lesson-6-1', 'lesson-15-2'],
    glossaryTermIds: ['stockbroker', 'sebi', 'demat-account'],
  },
];
