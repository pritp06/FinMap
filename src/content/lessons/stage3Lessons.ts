import type { Lesson } from '../../types';

export const STAGE_3_LESSONS: Lesson[] = [
  {
    id: 'lesson-8-1',
    moduleId: 'module-8',
    title: 'Market Capitalisation: Large-, Mid- & Small-Cap Explained',
    summary:
      'Why a ₹50 share can belong to a giant company while a ₹3,000 share can belong to a smaller business—understanding total company size.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l8-1-def',
        type: 'definition',
        term: 'Market Capitalisation (Market Cap)',
        summary:
          'The total market value of a company’s outstanding shares, calculated as Share Price × Total Number of Shares.',
        everyday:
          'Buying a house isn’t judged by the price of one brick—it’s the brick price multiplied by total bricks. Similarly, a single share price alone never tells you if a company is "cheap" or "big".',
      },
      {
        id: 'l8-1-example',
        type: 'example',
        heading: 'Why Share Price Alone Misleads Beginners',
        badge: 'Fictional Illustrative Example',
        narrative: 'Compare two fictional companies on an exchange:',
        breakdown: [
          {
            label: 'Company Alpha',
            value: 'Share price ₹200 × 10 crore shares = ₹2,000 crore Market Cap',
          },
          {
            label: 'Company Beta',
            value: 'Share price ₹1,000 × 50 lakh shares = ₹500 crore Market Cap',
          },
          {
            label: 'Which company is larger?',
            value: 'Company Alpha is 4× larger even though its single share price is lower!',
          },
        ],
      },
      {
        id: 'l8-1-text',
        type: 'text',
        heading: 'SEBI Classifications in India',
        paragraphs: [
          'For mutual fund categorisation, SEBI ranks listed Indian companies by full market capitalisation every six months (published via AMFI):',
        ],
        bullets: [
          'Large-Cap: Ranks 1 to 100 largest companies. Typically more established businesses with higher liquidity and relatively lower volatility.',
          'Mid-Cap: Ranks 101 to 250. Growing companies with potential for faster expansion alongside sharper ups and downs.',
          'Small-Cap: Rank 251 onward. Smaller or newer businesses that can grow rapidly—or fall steeply during market downturns.',
        ],
      },
      {
        id: 'l8-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-8-1',
          prompt:
            'Company X trades at ₹80 per share with 5 crore shares. Company Y trades at ₹400 per share with 20 lakh shares. Which has the larger market cap?',
          options: [
            'Company Y because ₹400 is bigger than ₹80',
            'Company X (₹400 crore vs Company Y’s ₹80 crore)',
            'Both are equal',
            'Market cap cannot be calculated from price and share count',
          ],
          correctIndex: 1,
          explanation:
            'Market Cap = Share Price × Total Shares. Company X = ₹80 × 5 Cr = ₹400 Cr; Company Y = ₹400 × 0.2 Cr = ₹80 Cr.',
        },
      },
    ],
    relatedLessonIds: ['lesson-8-2', 'lesson-9-1'],
    glossaryTermIds: ['market-cap', 'large-cap', 'mid-cap', 'small-cap'],
  },
  {
    id: 'lesson-8-2',
    moduleId: 'module-8',
    title: 'Dividends, Stock Splits, Bonus Issues & Corporate Actions',
    summary:
      'What happens when a company shares cash profits, splits one share into five, or issues bonus shares—and why free bonus shares do not create instant wealth.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l8-2-text',
        type: 'text',
        heading: 'Common Corporate Actions Explained',
        paragraphs: [
          'When a company rewards shareholders or restructures its share count, it announces corporate actions with an official Record Date and Ex-Date.',
        ],
        bullets: [
          'Dividend: A cash distribution paid out of profits per share directly into your linked bank account. Companies are not forced to pay dividends every year.',
          'Stock Split (e.g., 1:5): Divides 1 existing share into 5 smaller shares while dividing the price proportionally (a ₹1,000 share adjusts around ₹200). Total holding value stays the same; affordability/liquidity improves.',
          'Bonus Issue (e.g., 1:1): Grants 1 extra share for every 1 share held by transferring reserves into share capital—the market price halves proportionally on the ex-date.',
          'Rights Issue: Offers existing shareholders the option (not obligation) to buy additional shares, often at a discount to market price.',
        ],
      },
      {
        id: 'l8-2-callout',
        type: 'callout',
        variant: 'misconception',
        heading: 'Bonus Shares Do Not Multiply Your Money Overnight',
        body: 'Cutting one ₹400 pizza into 8 slices instead of 4 gives you more slices, not more pizza. Similarly, a 1:1 bonus doubles your shares and halves the share price on the ex-date so total value starts unchanged.',
      },
      {
        id: 'l8-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-8-2',
          prompt:
            'You hold 100 shares at ₹600 each (₹60,000 total). The company executes a 1:2 stock split. Immediately on adjustment, what happens?',
          options: [
            'You hold 200 shares priced around ₹300 each (total ~₹60,000)',
            'You hold 200 shares still priced at ₹600 (instant ₹1,20,000)',
            'You hold 50 shares priced at ₹300',
            'Your shares are converted into bank deposits',
          ],
          correctIndex: 0,
          explanation:
            'A stock split increases the number of shares and proportionally adjusts the price downward so total economic ownership stays intact.',
        },
      },
    ],
    relatedLessonIds: ['lesson-8-1', 'lesson-9-2'],
    glossaryTermIds: ['dividend', 'stock-split', 'bonus-issue'],
  },
  {
    id: 'lesson-11-1',
    moduleId: 'module-11',
    title: 'How Mutual Funds Work: AMCs, NAV & Categories',
    summary:
      'Discover how mutual funds pool savings from thousands of investors into diversified portfolios managed by professionals.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l11-1-def',
        type: 'definition',
        term: 'Mutual Fund & NAV (Net Asset Value)',
        summary:
          'A mutual fund pools money from many investors to buy a diversified basket of stocks, bonds, or both. NAV is the per-unit market price of that basket after expenses.',
        everyday:
          'Instead of baking ten separate cakes yourself, 500 neighbours contribute money to a shared baker who buys all ingredients in bulk and gives each person units proportional to their contribution.',
      },
      {
        id: 'l11-1-text',
        type: 'text',
        heading: 'Key Building Blocks: AMC, Equity, Debt & Hybrid Funds',
        paragraphs: [
          'An Asset Management Company (AMC)—also called a fund house—creates schemes managed by professional fund managers under strict SEBI mutual fund regulations.',
          'Equity mutual funds invest mostly in company shares for long-term growth (higher short-term volatility). Debt mutual funds invest in government or corporate bonds for relatively steadier income (subject to interest-rate and credit risks). Hybrid funds blend equity and debt.',
        ],
      },
      {
        id: 'l11-1-callout',
        type: 'callout',
        variant: 'misconception',
        heading: 'A ₹10 NAV Is Not "Cheaper" Than a ₹100 NAV',
        body: 'Two mutual funds holding identical stocks grow by the exact same percentage whether one starts at ₹10 NAV or ₹100 NAV. Percentage return on your invested rupees—not unit price—is what matters.',
      },
      {
        id: 'l11-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-11-1',
          prompt:
            'If Fund A has an NAV of ₹15 and Fund B has an NAV of ₹150, and both hold identical portfolios that rise 10%, which earns more on a ₹10,000 investment?',
          options: [
            'Fund A because you get more units at ₹15',
            'Fund B because higher NAV means stronger performance',
            'Both earn the same 10% (₹1,000 gain before expenses/tax)',
            'Neither earns anything unless NAV crosses ₹200',
          ],
          correctIndex: 2,
          explanation:
            'Absolute NAV level alone does not make a fund cheap or expensive. A 10% portfolio gain increases ₹10,000 to ₹11,000 in both cases.',
        },
      },
    ],
    relatedLessonIds: ['lesson-11-2', 'lesson-12-1'],
    glossaryTermIds: ['mutual-fund', 'nav', 'amc'],
  },
  {
    id: 'lesson-11-2',
    moduleId: 'module-11',
    title: 'Expense Ratio, Exit Load, Riskometer & Active vs Passive Funds',
    summary:
      'Learn what costs reduce your fund returns, how to read SEBI’s Riskometer and Scheme Information Document, and how index funds differ from active funds.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l11-2-comp',
        type: 'comparison',
        heading: 'Active Funds vs Passive (Index) Funds',
        leftLabel: 'Active Mutual Fund',
        rightLabel: 'Passive / Index Fund',
        rows: [
          {
            dimension: 'Goal',
            left: 'Fund manager selects stocks aiming to beat a benchmark index',
            right: 'Replicates a target index (e.g., Nifty 50) in the same weights',
          },
          {
            dimension: 'Expense Ratio (Annual Fee)',
            left: 'Higher, to pay for research teams and active management',
            right: 'Lower, because portfolio follows index rules automatically',
          },
          {
            dimension: 'Manager Selection Risk',
            left: 'Present—active funds can outperform OR underperform their index',
            right: 'Minimal tracking difference; mirrors index ups and downs',
          },
        ],
      },
      {
        id: 'l11-2-text',
        type: 'text',
        heading: 'Costs & Disclosures to Always Check',
        paragraphs: [
          'Total Expense Ratio (TER) is the annual percentage fee deducted daily from the fund’s NAV to cover management and operating costs. Direct plans exclude distributor commissions and therefore carry a lower expense ratio than Regular plans.',
          'An Exit Load (such as 1% if redeemed within 1 year) may apply to discourage ultra-short withdrawals. Always inspect the SEBI-mandated Riskometer (ranging from Low to Very High risk) and Scheme Information Document (SID) before evaluating any scheme.',
        ],
      },
      {
        id: 'l11-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-11-2',
          prompt:
            'Why does a Direct Plan of the same mutual fund generally have higher long-term net returns than its Regular Plan?',
          options: [
            'It buys completely different stocks',
            'It avoids ongoing distributor commissions, resulting in a lower Expense Ratio',
            'It is exempt from all market risks',
            'SEBI pays a bonus on Direct Plans',
          ],
          correctIndex: 1,
          explanation:
            'Direct and Regular plans of a scheme hold the exact same portfolio; Direct plans have a lower expense ratio because no distributor trail commission is included.',
        },
      },
    ],
    relatedLessonIds: ['lesson-11-1', 'lesson-12-2'],
    glossaryTermIds: ['expense-ratio', 'exit-load', 'riskometer'],
  },
  {
    id: 'lesson-12-1',
    moduleId: 'module-12',
    title: 'SIP, Compounding & Rupee-Cost Averaging',
    summary:
      'See how small monthly contributions compound over time, how rupee-cost averaging works in choppy markets, and where its limits lie.',
    readingTimeMinutes: 8,
    sections: [
      {
        id: 'l12-1-def',
        type: 'definition',
        term: 'SIP (Systematic Investment Plan)',
        summary:
          'A disciplined method of investing a fixed rupee amount at regular intervals (usually monthly) into a mutual fund, rather than trying to time market highs and lows.',
        everyday:
          'Setting aside ₹3,000 every salary day automatically—buying more units when prices dip and fewer units when prices rise.',
      },
      {
        id: 'l12-1-text',
        type: 'text',
        heading: 'The Math of Compounding & Honest Limits of Rupee-Cost Averaging',
        paragraphs: [
          'Compounding happens when your returns begin generating their own returns year after year. Time is the strongest multiplier in compounding: starting earlier often matters more than trying to chase slightly higher returns late.',
          'Rupee-cost averaging lowers your average unit cost when prices fluctuate down and recover. However, it is NOT magic protection: if a fund stays in a prolonged downward trend or you exit during a crash, a SIP can still show losses. And in steadily rising markets, deploying a lump sum earlier mathematically captures more time in the market.',
        ],
      },
      {
        id: 'l12-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-12-1',
          prompt: 'Which statement about a Systematic Investment Plan (SIP) is factually accurate?',
          options: [
            'A SIP guarantees positive returns after 3 years',
            'A SIP buys more units when NAV falls and fewer when NAV rises, but cannot prevent losses if the market falls below your average cost',
            'A SIP is a type of bank Fixed Deposit insured by RBI',
            'You can only start a SIP with ₹1,00,000 per month',
          ],
          correctIndex: 1,
          explanation:
            'SIPs automate discipline and enable rupee-cost averaging, but underlying market risk still remains—returns are never guaranteed.',
        },
      },
    ],
    relatedLessonIds: ['lesson-12-2', 'lesson-11-1'],
    glossaryTermIds: ['sip', 'compounding', 'rupee-cost-averaging'],
  },
  {
    id: 'lesson-12-2',
    moduleId: 'module-12',
    title: 'Exchange-Traded Funds (ETFs) vs Mutual Funds',
    summary:
      'Compare ETFs traded live on exchanges with traditional mutual funds bought at end-of-day NAV.',
    readingTimeMinutes: 7,
    sections: [
      {
        id: 'l12-2-comp',
        type: 'comparison',
        heading: 'ETF vs Index Mutual Fund',
        leftLabel: 'ETF (Exchange-Traded Fund)',
        rightLabel: 'Index Mutual Fund',
        rows: [
          {
            dimension: 'Where You Buy',
            left: 'Traded on NSE/BSE through a Trading + Demat account',
            right: 'Directly via AMC/platform—Demat account optional',
          },
          {
            dimension: 'Pricing',
            left: 'Changes continuously during market hours (check Bid-Ask liquidity!)',
            right: 'Single end-of-day NAV calculated after market close',
          },
          {
            dimension: 'Automation',
            left: 'Usually manual orders (some brokers offer stock SIPs)',
            right: 'Built-in automated monthly SIP mandates',
          },
        ],
      },
      {
        id: 'l12-2-callout',
        type: 'callout',
        variant: 'note',
        heading: 'Watch ETF Liquidity & iNAV',
        body: 'Thinly traded Indian ETFs can sometimes trade on the exchange at prices noticeably away from their underlying Indicative NAV (iNAV). Always check trading volume and bid-ask spread before placing an ETF order.',
      },
      {
        id: 'l12-2-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-12-2',
          prompt:
            'Which requirement applies to buying an ETF on the NSE that is NOT mandatory for buying an open-ended index mutual fund?',
          options: [
            'Having a Trading and Demat account',
            'Having a PAN card (KYC)',
            'Reading risk disclosures',
            'Understanding the underlying index',
          ],
          correctIndex: 0,
          explanation:
            'Because ETFs trade on stock exchanges like shares, you need a Trading and Demat account. Mutual funds can be held in Statement of Account (SoA) form without Demat.',
        },
      },
    ],
    relatedLessonIds: ['lesson-12-1', 'lesson-13-1'],
    glossaryTermIds: ['etf', 'nav', 'bid-ask-spread'],
  },
  {
    id: 'lesson-13-1',
    moduleId: 'module-13',
    title: 'Stock Market Indices: Nifty 50, Sensex & Benchmarking',
    summary:
      'Understand what an index measures, how free-float weighting works, and why an index cannot be equated with a single company share.',
    readingTimeMinutes: 6,
    sections: [
      {
        id: 'l13-1-def',
        type: 'definition',
        term: 'Stock Market Index',
        summary:
          'A statistical scorecard tracking the combined performance of a selected basket of stocks—giving a quick pulse of the overall market or a specific sector.',
        everyday:
          'Just like a school’s average board-exam score summarises how a group of students performed together, an index summarises a basket of stocks.',
      },
      {
        id: 'l13-1-text',
        type: 'text',
        heading: 'Nifty 50, BSE Sensex & Free-Float Weighting',
        paragraphs: [
          'Nifty 50 tracks 50 large, liquid Indian companies across major sectors on the NSE. BSE Sensex tracks 30 well-established companies on the BSE. Sectoral indices (like Nifty Bank or Nifty IT) track specific industries.',
          'Both Nifty 50 and Sensex use free-float market-capitalisation weighting. "Free-float" excludes locked-in promoter shares and counts only shares readily available for public trading. As a result, larger companies have greater influence over index points than smaller constituents.',
          'An index is a benchmark for measuring performance—not a single stock you buy directly (though index mutual funds and index ETFs track it).',
        ],
      },
      {
        id: 'l13-1-quiz',
        type: 'quiz',
        heading: 'Quick Knowledge Check',
        question: {
          id: 'q-13-1',
          prompt: 'In Nifty 50 and Sensex, why do some companies move the index more than others?',
          options: [
            'Whichever company has the highest single-share price in rupees moves it most',
            'Companies are weighted by free-float market capitalisation, so larger publicly traded companies carry higher weight',
            'Weights are picked alphabetically',
            'All 50 companies always move the index identically',
          ],
          correctIndex: 1,
          explanation:
            'Free-float market-cap weighting gives higher weight to companies whose publicly tradable market value is largest.',
        },
      },
    ],
    relatedLessonIds: ['lesson-12-2', 'lesson-8-1'],
    glossaryTermIds: ['nifty-50', 'sensex', 'market-cap'],
  },
];
