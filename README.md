# FinMap — Indian Stock Market Learning Platform

> **Understand the Indian stock market, one concept at a time.**

FinMap is a responsive, editorial-grade educational web application built to teach absolute beginners in India how the stock market works from first principles—without brokerage hype, stock tips, or financial jargon barriers.

FinMap combines a **6-stage, 15-module curriculum (25 structured lessons)**, **interactive visual market explorers**, **pure-function INR calculators & safe practice simulators**, a **63-term A–Z glossary**, **15 module quizzes with flip-style flashcards**, and **resilient browser-local progress persistence**.

---

## Table of Contents

1. [Project Purpose & Boundaries](#project-purpose--boundaries)
2. [Key Features Overview](#key-features-overview)
3. [Complete 6-Stage Curriculum (15 Modules)](#complete-6-stage-curriculum-15-modules)
4. [Interactive Visual Explorers (`/explore`)](#interactive-visual-explorers-explore)
5. [Calculators & Practice Simulators (`/tools`)](#calculators--practice-simulators-tools)
6. [Glossary, Quizzes & Global Search](#glossary-quizzes--global-search)
7. [Architecture & Tech Stack](#architecture--tech-stack)
8. [Application Routes](#application-routes)
9. [Data Trust, Hybrid API & Financial Safety](#data-trust-hybrid-api--financial-safety)
10. [Accessibility & Performance Engineering](#accessibility--performance-engineering)
11. [Folder Structure](#folder-structure)
12. [Getting Started & Scripts](#getting-started--scripts)
13. [Testing & Verification](#testing--verification)
14. [License & Rights](#license--rights)

---

## Project Purpose & Boundaries

FinMap is strictly an **educational product**, not a brokerage, trading terminal, or SEBI-registered investment adviser:

- **Explains, never advises:** Teaches how Indian market institutions, products, and risks work without issuing buy/sell calls or personalised portfolio advice.
- **No real-money integrations:** Zero brokerage logins, Demat/KYC onboarding, payment flows, or real order execution.
- **Honest data labelling:** Sample charts, fictional practice companies, hypothetical IPO scenarios, and optional external historical NAV data are prominently tagged with status badges.
- **No backend or account wall:** Learning progress and virtual sandbox state persist locally in browser `localStorage` with graceful fallback if storage is unavailable or corrupted.

---

## Key Features Overview

| Area | Route | Highlights |
| :--- | :--- | :--- |
| **Home** | `/` | Editorial hero, beginner entry CTA, Resume Last Lesson link, SVG self-drawing signature chart (`Replay` / `Static view` + `prefers-reduced-motion` support), 6-stage overview, and optional on-demand AMFI NAV fetch demo |
| **Learn** | `/learn` | 6 stages, 15 modules, 25 lessons with plain-English definitions, everyday analogies, fictional Indian examples, comparisons, misconceptions, inline checks, glossary links, and completion tracking |
| **Explore** | `/explore` | Interactive Indian Market Ecosystem map, 5-step T+1 Order-to-Settlement visualiser, interactive sample Candlestick Explorer, and side-by-side product comparisons |
| **Tools** | `/tools` | SIP Calculator, Compound Interest Calculator, SIP vs Lump-Sum Comparison, IPO Application Simulator, Virtual Trading Practice Sandbox (`₹1,00,000` fictional paper cash), and Risk/Return/Inflation Explorer |
| **Glossary** | `/glossary` | 63 plain-English Indian market terms with A–Z filter bar, live search, everyday examples, and links to related lessons |
| **Quiz** | `/quiz` | 15 topic quizzes (one per module) with detailed answer explanations, missed-concept pointers, and keyboard-accessible flip flashcards |
| **Global Search** | `Ctrl + K` / Header | Lazy-loaded modal searching across lessons, modules, glossary terms, tools, explore pages, and quizzes |

---

## Complete 6-Stage Curriculum (15 Modules)

### Stage 1 — Understand the Basics
1. **Module 1: Stock Market Fundamentals** — Fractional ownership, why companies issue equity vs debt, saving vs investing vs trading, and primary vs secondary markets.
2. **Module 2: How the Indian Stock Market Works** — Roles of NSE, BSE, SEBI, RBI, NSDL, CDSL, Depository Participants (DPs), Clearing Corporations (NCL/ICCL), and RTAs.
3. **Module 3: Types of Financial Markets** — Equity, debt, money, commodity, currency, and derivatives markets (including SEBI-backed caution on leveraged F&O risk).

### Stage 2 — Understand How It Works
4. **Module 4: IPO (Initial Public Offering)** — DRHP & RHP, Fresh Issue vs Offer for Sale (OFS), price band, lot size, QIB/NII/Retail categories, ASBA/UPI blocked funds, allotment lottery, and listing risk.
5. **Module 5: Stock Trading Fundamentals** — Market vs Limit orders, bid-ask spread, liquidity, volatility, circuit limits, intraday vs delivery, conceptual trade taxes/charges, and T+1 settlement.
6. **Module 6: Demat, Trading and Bank Accounts** — How the 3-account system connects, KYC & PAN, DP ID & BO ID, Consolidated Account Statement (CAS), and account security hygiene.
7. **Module 7: Brokers and Trading Platforms** — Full-service vs discount broker fee models, hidden charges, and a neutral checklist for verifying SEBI registration.

### Stage 3 — Understand Investments
8. **Module 8: Stocks and Companies** — Market capitalisation (`Price × Shares`), SEBI Large-/Mid-/Small-Cap tiers, dividends, stock splits, bonus issues, and rights issues.
9. **Module 11: Mutual Funds** — Pooled investing, AMCs, Net Asset Value (NAV) myths, equity/debt/hybrid categories, Total Expense Ratio (TER), Direct vs Regular plans, exit load, Riskometer, and active vs passive funds.
10. **Module 12: SIP, Compounding and ETFs** — Systematic Investment Plans (SIPs), compounding math, rupee-cost averaging (and its limitations), and Exchange-Traded Funds (ETFs) vs index mutual funds.
11. **Module 13: Stock Market Indices** — What indices measure, NSE Nifty 50 & BSE Sensex, free-float market-cap weighting, and benchmarking.

### Stage 4 — Understand Company Performance
12. **Module 9: Fundamental Analysis** — Revenue, operating margin, net profit, Operating Cash Flow (CFO), Balance Sheet identity (`Assets = Liabilities + Equity`), P/E, ROE, Debt-to-Equity, qualitative moats, and limits of historical statements.

### Stage 5 — Understand Price Movements
13. **Module 10: Technical Analysis** — OHLC candlestick anatomy, timeframes, support/resistance zones, volume context, moving averages, and why chart patterns never guarantee future prices.

### Stage 6 — Become a Responsible Investor
14. **Module 14: Other Investment Products** — Government Securities (G-Secs), Treasury Bills (T-Bills), corporate bonds, REITs, InvITs, commodities, and derivative risks.
15. **Module 15: Risks, Taxation and Investor Safety** — Market, concentration, liquidity, and inflation risks; diversification; date-stamped STCG/LTCG/dividend tax concepts; scam red flags; and escalating grievances via SEBI SCORES & SMART ODR.

---

## Interactive Visual Explorers (`/explore`)

- **Indian Market Ecosystem (`/explore/market-ecosystem`):** Interactive map of SEBI, RBI, NSE & BSE, Clearing Corporations, NSDL & CDSL, Brokers/DPs, and RTAs with clear role distinctions.
- **Order-to-Settlement Flow (`/explore/order-flow`):** 5-step interactive walkthrough from order placement on T-Day to Demat credit and CAS confirmation on T+1.
- **Candlestick Explorer (`/explore/candlesticks`):** Custom accessible SVG OHLC + Volume chart using clearly labelled fictional data (*Kaveri Textiles Ltd.*). Every candle is keyboard-focusable (`Tab` + `Enter`/`Space`) and updates the OHLC breakdown panel.
- **Product Comparisons (`/explore/comparisons`):** Tabbed tables comparing Individual Stocks vs Equity Mutual Funds, ETFs vs Index Mutual Funds, and Saving vs Investing vs Trading.

---

## Calculators & Practice Simulators (`/tools`)

All financial formulas live in isolated pure functions inside `src/lib/calculations/finance.ts` with unit tests, explicit assumptions, Indian numbering (`en-IN` `₹1,00,000` / Lakhs / Crores), and input bounds validation:

- **SIP Calculator (`/tools/sip-calculator`):** Monthly contribution, horizon (years), assumed annual return (`r / 12 / 100`), explicit beginning-of-month vs end-of-month timing selector, yearly stacked SVG bar chart, and disclosed assumptions.
- **Compound Interest Calculator (`/tools/compound-interest`):** Principal, optional monthly addition, horizon, nominal rate, annual/quarterly/monthly compounding frequency, effective annual yield display, and SVG schedule chart.
- **SIP vs Lump-Sum Comparison (`/tools/sip-vs-lumpsum`):** Compares deploying equal total capital via monthly SIP vs upfront lump-sum under shared assumptions without claiming one is universally better.
- **IPO Application Simulator (`/tools/ipo-simulator`):** Calculates total shares and ASBA/UPI blocked amount from issue price, lot size, and lots; flags when applications cross the `₹2,00,000` Retail cap into NII; and demonstrates 1x, 3x, and 15x hypothetical allotment scenarios with an explicit non-prediction disclaimer.
- **Virtual Trading Practice (`/tools/virtual-trading`):** Local-only paper sandbox starting with `₹1,00,000` fictional cash across 4 fictional sample instruments (`NARMADA-SIM`, `DECCAN-SIM`, `SAHYADRI-SIM`, `BHARAT-ETF-SIM`), supporting `BUY`/`SELL`, `DELIVERY`/`INTRADAY`, `MARKET`/`LIMIT` orders, conceptual statutory charge estimation, and full sandbox reset.
- **Risk, Return & Inflation Explorer (`/tools/risk-inflation`):** Inflation purchasing-power erosion calculator, Indian risk-return spectrum table, and interactive Myth vs Reality cards.

---

## Glossary, Quizzes & Global Search

- **Glossary (`/glossary`, `/glossary/:termId`):** 63 curated definitions with A–Z letter filtering, keyword search, everyday analogies, and bidirectional links to lessons and related terms.
- **Quizzes & Flashcards (`/quiz`, `/quiz/:quizId`):** 15 module quizzes giving option-level explanations and missed-concept references, paired with flip-style flashcards.
- **Global Search (`GlobalSearchModal`):** Instant client-side search across all 25 lessons, 15 modules, 63 glossary terms, 6 tools, 4 explore guides, and 15 quizzes (`Ctrl + K` or header button).

---

## Architecture & Tech Stack

- **UI Framework:** React 19 + TypeScript (`strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`)
- **Build Tooling:** Vite 7 with route-level `React.lazy` code splitting
- **Routing:** React Router v7 (`BrowserRouter`, nested feature routes, and helpful 404 page)
- **Styling:** Custom CSS design tokens (`tokens.css`) + CSS Modules (zero CSS runtime overhead)
- **Visualisations:** Lightweight custom SVG + CSS animations (no external chart or animation libraries)
- **Persistence:** Typed `localStorage` layer (`progressStorage.ts`, `virtualTradingStorage.ts`) with schema versioning and corruption/quota recovery
- **Testing & Quality:** Vitest, React Testing Library, `@testing-library/jest-dom`, ESLint 9, Prettier 3

---

## Application Routes

```text
/                          Home (Editorial Hero, Signature SVG Chart, Curriculum Map, Hybrid Data Demo)
/learn                     6-Stage / 15-Module Curriculum & Progress Tracker
/learn/:moduleId           Module Overview, Learning Outcomes & Lesson List
/lesson/:lessonId          Structured Editorial Lesson + Inline Knowledge Check
/explore                   Explore Hub
/explore/market-ecosystem  Interactive Indian Market Institutions Diagram
/explore/order-flow        5-Step T+1 Order-to-Settlement Visualiser
/explore/candlesticks      Interactive Sample OHLC + Volume Candlestick Explorer
/explore/comparisons       Product & Strategy Comparisons
/tools                     Calculators & Simulators Hub
/tools/sip-calculator      SIP Calculator
/tools/compound-interest   Compound Interest Calculator
/tools/sip-vs-lumpsum      SIP vs Lump-Sum Scenario Comparison
/tools/ipo-simulator       IPO Application & Allotment Simulator
/tools/virtual-trading     Fictional Virtual Trading Sandbox
/tools/risk-inflation      Inflation Erosion, Risk Spectrum & Myths vs Reality
/glossary                  Searchable A–Z Financial Glossary
/glossary/:termId          Glossary Term Detail & Cross-Links
/quiz                      Topic Quizzes & Flashcards Hub
/quiz/:quizId              Interactive Quiz Session & Flashcard Mode
```

---

## Data Trust, Hybrid API & Financial Safety

- **Zero Secrets in Frontend:** No API keys or private credentials exist anywhere in client source.
- **Provider-Neutral Adapter (`MarketEducationDataAdapter`):** `MfApiEducationalAdapter` in `src/integrations/api/marketDataAdapter.ts` optionally fetches a public end-of-day AMFI mutual fund NAV from `api.mfapi.in` on user click with a 5-second timeout, payload validation, source/date attribution, and automatic fallback to FinMap sample data if offline or unreachable.
- **Error Logging:** Reproducible build/test/runtime issues are tracked newest-first in [`ERROR_LOG.md`](./ERROR_LOG.md).

---

## Accessibility & Performance Engineering

- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `footer`), skip-to-content link, visible `:focus-visible` outlines, keyboard-operable SVG candlesticks and search modal (`Ctrl + K` / `Esc`), `aria-live` calculator updates, non-colour status indicators (`▲`/`▼` + badges), and `prefers-reduced-motion` support.
- **Performance:** Route-level `lazy()` loading, lazy-loaded `GlobalSearchModal`, lightweight curriculum stats (`src/content/stats.ts`) so the Home bundle stays lean, non-render-blocking async Google Fonts (`media="print" onload="this.media='all'"`) with system font fallbacks, and valid `public/robots.txt`.

---

## Folder Structure

```text
FinMap/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── _headers              # Security & CSP headers for Netlify / Cloudflare Pages
│   └── _redirects            # SPA routing rewrite for Netlify / Cloudflare Pages
├── .github/workflows/ci.yml  # GitHub Actions CI (format, lint, test, build)
├── src/
│   ├── app/                  # App root, providers, lazy router
│   ├── components/
│   │   ├── calculators/      # GrowthComparisonChart SVG component
│   │   ├── charts/           # Homepage SignatureStockChart SVG component
│   │   ├── common/           # Icon, DataStatusBadge, EducationalNotice, shared UI styles
│   │   ├── feedback/         # AppErrorBoundary
│   │   ├── learning/         # LessonSectionRenderer
│   │   └── navigation/       # AppShell (header/footer) & GlobalSearchModal
│   ├── content/              # 6 stages, 15 modules, 25 lessons, 63 glossary terms, 15 quizzes
│   ├── features/             # home, learn, explore, tools, glossary, quiz, not-found
│   ├── hooks/                # useLearningProgress, useReducedMotion, useDocumentTitle
│   ├── integrations/         # provider-neutral API adapter + curated sample datasets
│   ├── lib/                  # pure finance math, INR formatting, validation, search, storage
│   ├── styles/               # tokens.css, typography.css, global.css
│   ├── test/                 # Vitest + React Testing Library suites
│   └── types/                # Strict TypeScript domain models
├── .gitignore
├── .prettierrc
├── ERROR_LOG.md
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json               # SPA rewrites & security headers for Vercel
└── vite.config.ts
```

---

## Getting Started & Scripts

### Prerequisites
- Node.js `>= 20` and `npm`

### Installation & Local Development

```bash
npm install
npm run dev
```

### Available npm Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server |
| `npm run build` | Run strict TypeScript check (`tsc -b`) and Vite production build |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run test` | Run all Vitest unit and component tests |
| `npm run test:watch` | Run Vitest in interactive watch mode |
| `npm run lint` | Run ESLint across all TypeScript/TSX source files |
| `npm run format` | Format source files with Prettier |
| `npm run format:check` | Check Prettier formatting without modifying files |

---

## Testing & Verification

Automated coverage in `src/test/` includes:
- **`finance.test.ts` (9 tests):** SIP timing & 0% edge cases, compound interest frequencies, SIP vs lump-sum math, IPO retail (`≤ ₹2,00,000`) vs NII classification, inflation erosion, INR lakh/crore formatting, input range validation, and virtual trading buy/sell/oversell guards.
- **`storageAndApi.test.ts` (6 tests):** Malformed JSON recovery, schema version mismatch reset, unavailable storage handling, MFAPI payload normalisation, offline sample fallback, and global search relevance.
- **`appComponents.test.tsx` (6 tests):** Verification of all 6 stages, 15 modules, 15 quizzes, 25 lessons, 63 glossary terms; Home rendering & chart labels; `localStorage` completion persistence; glossary search; SIP validation; and `prefers-reduced-motion` static fallback.
- **`dataIntegrity.test.ts` (5 tests):** Cross-reference integrity across all stages, modules, lessons, glossary terms, quizzes, and sample dataset OHLC/labelling checks.

---

## Deployment & GitHub Readiness

- **GitHub Actions CI (`.github/workflows/ci.yml`):** Automatically runs `npm ci`, `npm run format:check`, `npm run lint`, `npm run test`, and `npm run build` on pushes and PRs to `main`.
- **Vercel (`vercel.json`):** Configured with SPA rewrites, immutable asset caching, and security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`).
- **Netlify / Cloudflare Pages (`public/_redirects`, `public/_headers`):** Pre-configured SPA fallback (`/* /index.html 200`) and security headers. Build command: `npm run build`, publish directory: `dist`.

---

## License & Rights

© 2026 **FinMap**. All rights reserved.

*Educational Disclaimer: FinMap is a financial literacy portfolio project. All content, calculators, charts, and virtual trading exercises are for educational illustration only and do not constitute investment, tax, or legal advice.*
