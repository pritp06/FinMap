import type { MarketHighlight } from '../../types';

export type CandlestickSampleBar = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  note: string;
};

/**
 * Fictional illustrative price bars for educational Candlestick Explorer.
 * Never presented as live or real company market data.
 */
export const SAMPLE_CANDLESTICK_SERIES: {
  companyName: string;
  symbol: string;
  timeframe: string;
  bars: CandlestickSampleBar[];
} = {
  companyName: 'Kaveri Textiles Ltd. (Fictional Sample)',
  symbol: 'KAVERI-SAMPLE',
  timeframe: 'Daily (Illustrative 14 Sessions)',
  bars: [
    {
      date: 'Day 1',
      open: 242,
      high: 248,
      low: 239,
      close: 246,
      volume: 124000,
      note: 'Steady buying opened the range above ₹242.',
    },
    {
      date: 'Day 2',
      open: 246,
      high: 253,
      low: 244,
      close: 251,
      volume: 142000,
      note: 'Higher high and higher close indicate upward momentum.',
    },
    {
      date: 'Day 3',
      open: 251,
      high: 255,
      low: 247,
      close: 249,
      volume: 118000,
      note: 'Small bearish body after encountering selling near ₹255.',
    },
    {
      date: 'Day 4',
      open: 249,
      high: 252,
      low: 241,
      close: 243,
      volume: 165000,
      note: 'Sellers pushed price down toward the ₹241 zone.',
    },
    {
      date: 'Day 5',
      open: 243,
      high: 246,
      low: 238,
      close: 245,
      volume: 158000,
      note: 'Long lower wick shows buyers stepped in around ₹238 support.',
    },
    {
      date: 'Day 6',
      open: 245,
      high: 254,
      low: 244,
      close: 253,
      volume: 189000,
      note: 'Strong green candle with rising volume.',
    },
    {
      date: 'Day 7',
      open: 253,
      high: 261,
      low: 252,
      close: 259,
      volume: 210000,
      note: 'Breakout past prior ₹255 high in sample series.',
    },
    {
      date: 'Day 8',
      open: 259,
      high: 263,
      low: 256,
      close: 258,
      volume: 132000,
      note: 'Doji-like small body showing temporary pause / indecision.',
    },
    {
      date: 'Day 9',
      open: 258,
      high: 264,
      low: 255,
      close: 262,
      volume: 148000,
      note: 'Buyers held above ₹255 and closed near session high.',
    },
    {
      date: 'Day 10',
      open: 262,
      high: 266,
      low: 254,
      close: 255,
      volume: 194000,
      note: 'Profit booking pulled close back near session low.',
    },
    {
      date: 'Day 11',
      open: 255,
      high: 257,
      low: 248,
      close: 250,
      volume: 171000,
      note: 'Pullback toward earlier ₹250 area.',
    },
    {
      date: 'Day 12',
      open: 250,
      high: 256,
      low: 249,
      close: 255,
      volume: 151000,
      note: 'Bullish recovery off ₹249.',
    },
    {
      date: 'Day 13',
      open: 255,
      high: 265,
      low: 254,
      close: 264,
      volume: 204000,
      note: 'Wide bullish body as buyers retested ₹265.',
    },
    {
      date: 'Day 14',
      open: 264,
      high: 269,
      low: 261,
      close: 267,
      volume: 186000,
      note: 'Illustrative close at ₹267 — remember patterns never guarantee future moves.',
    },
  ],
};

export type VirtualInstrument = {
  symbol: string;
  name: string;
  sector: string;
  samplePrice: number;
  dayChangePercent: number;
  description: string;
};

export const VIRTUAL_SAMPLE_INSTRUMENTS: VirtualInstrument[] = [
  {
    symbol: 'NARMADA-SIM',
    name: 'Narmada Foods & Staples Ltd.',
    sector: 'Fictional Consumer Goods',
    samplePrice: 412.5,
    dayChangePercent: 1.4,
    description: 'Illustrative defensive consumer company used only for practice orders.',
  },
  {
    symbol: 'DECCAN-SIM',
    name: 'Deccan Digital Systems Ltd.',
    sector: 'Fictional IT Services',
    samplePrice: 1285.0,
    dayChangePercent: -0.8,
    description: 'Illustrative software exporter used only for practice orders.',
  },
  {
    symbol: 'SAHYADRI-SIM',
    name: 'Sahyadri Clean Power Ltd.',
    sector: 'Fictional Utilities',
    samplePrice: 246.25,
    dayChangePercent: 2.1,
    description: 'Illustrative power utility used only for practice orders.',
  },
  {
    symbol: 'BHARAT-ETF-SIM',
    name: 'Bharat Large-Cap Index ETF (Sample)',
    sector: 'Fictional Index ETF',
    samplePrice: 235.8,
    dayChangePercent: 0.6,
    description: 'Illustrative broad-index ETF unit for practising diversified allocation.',
  },
];

export const SAMPLE_MARKET_HIGHLIGHTS: MarketHighlight[] = [
  {
    id: 'sample-benchmark',
    label: 'Illustrative Large-Cap Index',
    value: '24,150.00',
    changeLabel: '+0.65% (Sample)',
    direction: 'up',
    status: 'sample',
    sourceName: 'FinMap Curated Educational Sample',
    asOf: 'Sample baseline (not live)',
    note: 'Educational placeholder demonstrating how an index level and daily change are read.',
  },
  {
    id: 'sample-mf-nav',
    label: 'Sample Nifty 50 Index Fund Direct NAV',
    value: '₹198.40',
    changeLabel: 'Historical Example',
    direction: 'flat',
    status: 'sample',
    sourceName: 'FinMap Curated Educational Sample',
    asOf: 'Sample baseline (not live)',
    note: 'Illustrative Net Asset Value; optionally fetch historical AMFI scheme data via MFAPI.',
  },
];
