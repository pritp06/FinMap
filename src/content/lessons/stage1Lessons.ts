import type { Lesson } from '../../types';

export const STAGE_1_LESSONS: Lesson[] = [
  {
    id: 'lesson-1-1',
    moduleId: 'module-1',
    title: 'What Is a Share and Why Do Companies Issue Them?',
    summary:
      'Discover how a business splits ownership into small units called shares, why founders invite public shareholders, and what drives prices up or down.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l1-1-def',
        type: 'definition',
        term: 'Stock / Share (Equity)',
        summary:
          'A share is a tiny unit of ownership in a company. Buying a share makes you a part-owner (shareholder) of that business—sharing in its long-term growth as well as its business risks.',
        everyday:
          'Think of a neighbourhood bakery worth ₹10 lakh divided into 1,000 equal slices of ₹1,000 each. If you buy 10 slices, you own 1% of the bakery.',
      },
      {
        id: 'l1-1-text1',
        type: 'text',
        heading: 'Why companies sell shares instead of only taking bank loans',
        paragraphs: [
          'Growing businesses need money (capital) to build factories, open stores, or pay for technology. A business has two broad ways to raise that money: borrow it (debt) or invite co-owners (equity).',
          'With a bank loan, the company must pay fixed interest every month regardless of whether business was good or slow. When a company issues equity shares, investors provide capital in exchange for partial ownership—the company does not have to repay that money on a fixed schedule, and shareholders earn returns only if the business thrives.',
        ],
        bullets: [
          'Shareholders can benefit in two ways: share price appreciation if the business becomes more valuable, and dividends if the company shares part of its profits.',
          'Returns are never guaranteed: if profits shrink or the business struggles, share prices can fall below what you paid.',
        ],
      },
      {
        id: 'l1-1-example',
        type: 'example',
        heading: 'Illustrative Example: Dakshin Spice Mills Ltd.',
        badge: 'Fictional Illustrative Example',
        narrative:
          'Meera runs Dakshin Spice Mills, a fictional masala brand in Coimbatore. To build a new packaging plant costing ₹5 crore without heavy loan EMIs, the company issues 5,00,000 new shares at ₹100 each to public investors.',
        breakdown: [
          { label: 'Capital raised by company', value: '₹5,00,00,000 (5 crore)' },
          { label: 'Sample share price', value: '₹100 per share' },
          { label: 'Aarav buys 100 shares', value: '₹10,000 invested (becomes part-owner)' },
          {
            label: 'If business grows well over years',
            value: 'Share value may rise; dividends may be paid',
          },
          {
            label: 'If raw material costs surge & profits fall',
            value: 'Share price can drop below ₹100',
          },
        ],
      },
      {
        id: 'l1-1-callout',
        type: 'callout',
        variant: 'misconception',
        heading: 'Common Misconception: "Share prices move like lottery numbers"',
        body: 'In the short term, buyer excitement or panic can push prices around quickly. Over longer periods, a share price generally reflects whether the underlying business is growing its revenues, profits, and cash flows—not luck.',
      },
      {
        id: 'l1-1-takeaways',
        type: 'takeaways',
        heading: 'Key Takeaways',
        items: [
          'A share represents fractional ownership in a real business, not just a ticker symbol on a screen.',
          'Companies issue shares to raise long-term growth capital without taking on mandatory interest repayments.',
          'Shareholders face both upside potential and the risk of losing capital.',
        ],
      },
      {
        id: 'l1-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-1-1',
          prompt:
            'When you buy equity shares of a listed company, what is your legal relationship to that company?',
          options: [
            'You are a lender who must be paid fixed interest every quarter',
            'You are a part-owner sharing in both potential growth and risk',
            'You are a customer with a discount guarantee on its products',
            'You are guaranteed at least your original money back after one year',
          ],
          correctIndex: 1,
          explanation:
            'Equity shares represent partial ownership. Unlike a bank fixed deposit or corporate bond, there is no promised fixed interest or capital guarantee.',
        },
      },
    ],
    relatedLessonIds: ['lesson-1-2', 'lesson-2-1'],
    glossaryTermIds: ['share', 'equity', 'dividend'],
  },
  {
    id: 'lesson-1-2',
    moduleId: 'module-1',
    title: 'Saving vs Investing vs Trading — And Primary vs Secondary Markets',
    summary:
      'Learn the crucial difference between parking money safely, building wealth over years, and short-term trading—plus where shares are created vs traded.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l1-2-comp',
        type: 'comparison',
        heading: 'Saving, Investing, and Trading Are Not the Same Activity',
        leftLabel: 'Investing (Long-Term Ownership)',
        rightLabel: 'Trading (Short-Term Price Moves)',
        rows: [
          {
            dimension: 'Time Horizon',
            left: 'Years to decades (e.g., 5–20+ years)',
            right: 'Minutes, days, or a few weeks',
          },
          {
            dimension: 'Core Focus',
            left: 'Business growth, earnings, compounding, dividends',
            right: 'Supply/demand, momentum, liquidity, price patterns',
          },
          {
            dimension: 'Activity Level',
            left: 'Low frequency; periodic review',
            right: 'Frequent buying and selling; active monitoring',
          },
          {
            dimension: 'Transaction Costs & Tax Impact',
            left: 'Lower turnover keeps brokerage and taxes smaller',
            right: 'Higher turnover increases fees, taxes, and execution risk',
          },
        ],
      },
      {
        id: 'l1-2-text',
        type: 'text',
        heading: 'Where Saving Fits Before Either One',
        paragraphs: [
          'Saving means keeping money aside in low-risk, easily accessible places—like a savings bank account or a short-term Fixed Deposit (FD)—for emergencies and near-term expenses. Saving protects capital, though inflation slowly reduces what fixed cash can buy over long periods.',
          'Investing puts money into productive assets (like equity shares, mutual funds, or bonds) aiming to beat inflation over several years. Trading, by contrast, is the active attempt to profit from short-term price fluctuations and demands strict risk control, time, and experience.',
        ],
      },
      {
        id: 'l1-2-diagram',
        type: 'diagram',
        heading: 'Primary Market vs Secondary Market',
        caption: 'How a share moves from creation by the company to everyday investor trading.',
        nodes: [
          {
            label: '1. Primary Market (Creation)',
            role: 'Company -> First Investors',
            detail:
              'Through an IPO (Initial Public Offering), the company sells fresh shares and receives the money raised.',
          },
          {
            label: '2. Listing on Exchange',
            role: 'NSE / BSE',
            detail:
              'Once allotted, the shares are listed on stock exchanges so any eligible buyer or seller can transact.',
          },
          {
            label: '3. Secondary Market (Trading)',
            role: 'Investor <-> Investor',
            detail:
              'When you buy shares on NSE or BSE today, you buy from another investor—not from the company directly.',
          },
        ],
      },
      {
        id: 'l1-2-takeaways',
        type: 'takeaways',
        heading: 'Key Takeaways',
        items: [
          'Build an emergency savings buffer before putting money into market-linked investments.',
          'Investing focuses on long-term business ownership; trading focuses on short-term price movement.',
          'Companies receive capital in the primary market (IPO); everyday trades happen investor-to-investor in the secondary market.',
        ],
      },
      {
        id: 'l1-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-1-2',
          prompt:
            'When an investor buys 10 shares of an already-listed company on the NSE, who receives the purchase money?',
          options: [
            'The company’s founders directly',
            'SEBI as a listing fee',
            'Another investor who is selling those 10 shares (minus exchange/broker charges)',
            'The Reserve Bank of India (RBI)',
          ],
          correctIndex: 2,
          explanation:
            'On the secondary market (stock exchange), trades occur between buyers and sellers. The company only receives funds when it issues fresh shares in the primary market.',
        },
      },
    ],
    relatedLessonIds: ['lesson-1-1', 'lesson-4-1'],
    glossaryTermIds: ['primary-market', 'secondary-market', 'ipo'],
  },
  {
    id: 'lesson-2-1',
    moduleId: 'module-2',
    title: 'Exchanges (NSE & BSE) and Regulators (SEBI & RBI)',
    summary:
      'Meet the core institutions of India’s capital market: how NSE and BSE match orders, how SEBI protects investors, and where RBI’s role differs.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l2-1-def',
        type: 'definition',
        term: 'Stock Exchange (NSE & BSE)',
        summary:
          'A regulated marketplace where buyers and sellers meet electronically to trade listed shares and securities under transparent price discovery.',
        everyday:
          'Just as a well-organised agricultural mandi brings farmers and buyers together with visible prices and rules, NSE and BSE bring share buyers and sellers together digitally.',
      },
      {
        id: 'l2-1-text',
        type: 'text',
        heading: 'India’s Two National Stock Exchanges',
        paragraphs: [
          'India has two primary nationwide equity exchanges: the BSE (Bombay Stock Exchange, established in 1875 and Asia’s oldest stock exchange) and the NSE (National Stock Exchange, launched in the early 1990s with screen-based electronic trading).',
          'Many large Indian companies are listed on both NSE and BSE. Each exchange maintains its own flagship index—Sensex tracks 30 major companies on BSE, while Nifty 50 tracks 50 major companies on NSE.',
        ],
      },
      {
        id: 'l2-1-comp',
        type: 'comparison',
        heading: 'SEBI vs RBI — Two Distinct Regulators',
        leftLabel: 'SEBI (Securities and Exchange Board of India)',
        rightLabel: 'RBI (Reserve Bank of India)',
        rows: [
          {
            dimension: 'Core Mandate',
            left: 'Regulates capital markets—stock exchanges, brokers, mutual funds, depositories, and listed disclosures',
            right:
              'India’s central bank—manages monetary policy, repo rates, currency, banking system, and government debt markets',
          },
          {
            dimension: 'Investor Interaction',
            left: 'Protects securities investors through KYC norms, disclosure rules, and grievance portal SCORES',
            right: 'Protects bank depositors and oversees payment systems like UPI, NEFT, and RTGS',
          },
          {
            dimension: 'Impact on Markets',
            left: 'Sets trading rules, margin norms, circuit breakers, and IPO guidelines',
            right:
              'Interest rate decisions influence borrowing costs and bond yields across the economy',
          },
        ],
      },
      {
        id: 'l2-1-callout',
        type: 'callout',
        variant: 'note',
        heading: 'Important Clarity',
        body: 'SEBI regulates market fairness and disclosures; it does NOT verify whether a listed stock is "cheap" or guarantee profits. Every investor remains responsible for evaluating risk.',
      },
      {
        id: 'l2-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-2-1',
          prompt:
            'Which institution acts as the primary regulator of Indian stock exchanges, brokers, and mutual funds?',
          options: [
            'Reserve Bank of India (RBI)',
            'Securities and Exchange Board of India (SEBI)',
            'NSDL',
            'Bombay Stock Exchange (BSE)',
          ],
          correctIndex: 1,
          explanation:
            'SEBI regulates India’s securities markets (exchanges, brokers, mutual funds, depositories). RBI is India’s central bank overseeing banking and monetary policy.',
        },
      },
    ],
    relatedLessonIds: ['lesson-2-2', 'lesson-15-2'],
    glossaryTermIds: ['nse', 'bse', 'sebi', 'rbi'],
  },
  {
    id: 'lesson-2-2',
    moduleId: 'module-2',
    title: 'Depositories (NSDL & CDSL), DPs, Clearing Corporations & RTAs',
    summary:
      'Understand where your shares are actually stored electronically and who guarantees that every buyer gets shares and every seller gets cash.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l2-2-text1',
        type: 'text',
        heading: 'Depositories vs Depository Participants (DPs)',
        paragraphs: [
          'Before 1996, Indian shares existed as physical paper certificates that could be lost, torn, or forged. Today, shares exist in electronic "dematerialised" (Demat) form.',
          'India has two SEBI-registered central depositories: NSDL (National Securities Depository Limited) and CDSL (Central Depository Services (India) Limited). Think of NSDL and CDSL as secure central vaults that hold all dematerialised shares.',
          'However, an individual investor does not walk directly into NSDL or CDSL to open an account. Instead, you interact through a Depository Participant (DP)—an authorised intermediary such as a bank or stockbroker—much like how RBI is the central bank while you hold your savings account at a commercial bank branch.',
        ],
      },
      {
        id: 'l2-2-diagram',
        type: 'diagram',
        heading: 'Behind-the-Scenes Plumbing of Every Indian Trade',
        caption: 'Four specialised institutions keep money, records, and shares synchronised.',
        nodes: [
          {
            label: 'Stock Exchange (NSE / BSE)',
            role: 'Order Matching',
            detail: 'Matches buy and sell orders transparently by price and time.',
          },
          {
            label: 'Clearing Corporation (NCL / ICCL)',
            role: 'Settlement Guarantee',
            detail:
              'Acts as central counterparty—calculates net obligations and eliminates counterparty default risk.',
          },
          {
            label: 'Depository (NSDL / CDSL) via DP',
            role: 'Electronic Share Vault',
            detail:
              'Credits shares into the buyer’s Demat account and debits them from the seller’s Demat account.',
          },
          {
            label: 'RTA (Registrar & Transfer Agent)',
            role: 'Shareholder Registry',
            detail:
              'Maintains the company’s official shareholder register, processes IPO allotments, and coordinates dividend payouts.',
          },
        ],
      },
      {
        id: 'l2-2-takeaways',
        type: 'takeaways',
        heading: 'Key Takeaways',
        items: [
          'NSDL and CDSL are India’s two depositories; a Depository Participant (DP) is the intermediary connecting you to them.',
          'Clearing corporations guarantee settlement so you do not have to personally trust the stranger on the other side of a trade.',
          'RTAs handle company-level shareholder records, IPO allotment processing, and corporate action payouts.',
        ],
      },
      {
        id: 'l2-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-2-2',
          prompt:
            'Which statement accurately describes NSDL, CDSL, and a Depository Participant (DP)?',
          options: [
            'NSDL and CDSL are stock exchanges, while a DP is a mutual fund company',
            'NSDL and CDSL are central depositories holding shares electronically, and a DP is the SEBI-registered intermediary connecting investors to them',
            'A DP guarantees stock prices will rise after an IPO',
            'NSDL only handles government taxes while CDSL handles bank loans',
          ],
          correctIndex: 1,
          explanation:
            'NSDL and CDSL are India’s two central depositories. Investors open Demat accounts with them through a Depository Participant (DP) such as a bank or broker.',
        },
      },
    ],
    relatedLessonIds: ['lesson-2-1', 'lesson-6-1'],
    glossaryTermIds: ['nsdl', 'cdsl', 'dp', 'clearing-corporation', 'rta'],
  },
  {
    id: 'lesson-3-1',
    moduleId: 'module-3',
    title: 'Types of Financial Markets in India',
    summary:
      'Equity is only one part of the financial system. Explore debt, money, commodity, currency, and why derivatives are a higher-risk segment.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l3-1-text',
        type: 'text',
        heading: 'Mapping the Five Major Market Segments',
        paragraphs: [
          'Financial markets are grouped by what is being bought or sold and how long the contract lasts.',
        ],
        bullets: [
          'Equity Market: Buying and selling ownership shares of companies (e.g., NSE and BSE cash equity segment).',
          'Debt (Bond) Market: Lending money to governments or corporations for fixed or floating interest over medium-to-long periods.',
          'Money Market: Very short-term borrowing and lending (under 1 year), such as Treasury Bills (T-Bills) and Commercial Paper, typically used for liquidity management.',
          'Commodity & Currency Markets: Trading contracts linked to gold, crude oil, agricultural produce (on exchanges like MCX/NCDEX) or currency pairs (like USD/INR).',
          'Derivatives Market (Futures & Options): Contracts whose value derives from an underlying asset such as Nifty 50 or an individual stock.',
        ],
      },
      {
        id: 'l3-1-callout',
        type: 'callout',
        variant: 'caution',
        heading: 'Derivatives Are High-Risk, Leveraged Instruments',
        body: 'Futures and Options (F&O) use leverage and expiry dates. A small move in the underlying stock can wipe out a large fraction of capital quickly. Published SEBI studies have repeatedly shown that the vast majority of individual retail F&O traders incur net losses. Beginners should understand core equity investing thoroughly before ever considering derivatives.',
      },
      {
        id: 'l3-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-3-1',
          prompt:
            'Which market deals with short-term borrowing and lending instruments maturing in under one year (such as Treasury Bills)?',
          options: ['Equity Market', 'Money Market', 'Commodity Market', 'Derivatives Market'],
          correctIndex: 1,
          explanation:
            'The money market covers short-term debt instruments with maturities up to one year, such as Treasury Bills and Certificates of Deposit.',
        },
      },
    ],
    relatedLessonIds: ['lesson-1-2', 'lesson-14-1'],
    glossaryTermIds: ['equity', 'bond', 'derivatives'],
  },
];
