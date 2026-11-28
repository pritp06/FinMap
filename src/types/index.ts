export type StageId = 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4' | 'stage-5' | 'stage-6';

export type LearningStage = {
  id: StageId;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  moduleIds: string[];
};

export type LearningModule = {
  id: string;
  number: number;
  stageId: StageId;
  title: string;
  description: string;
  estimatedMinutes: number;
  outcomes: string[];
  lessonIds: string[];
  quizId: string;
};

export type LessonQuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type ComparisonRow = {
  dimension: string;
  left: string;
  right: string;
};

export type DiagramNode = {
  label: string;
  role: string;
  detail: string;
};

export type LessonSection =
  | {
      id: string;
      type: 'definition';
      heading?: string;
      term: string;
      summary: string;
      everyday: string;
    }
  | {
      id: string;
      type: 'text';
      heading: string;
      paragraphs: string[];
      bullets?: string[];
    }
  | {
      id: string;
      type: 'example';
      heading: string;
      badge: string;
      narrative: string;
      breakdown: { label: string; value: string }[];
    }
  | {
      id: string;
      type: 'steps';
      heading: string;
      steps: { title: string; detail: string }[];
    }
  | {
      id: string;
      type: 'diagram';
      heading: string;
      caption: string;
      nodes: DiagramNode[];
    }
  | {
      id: string;
      type: 'comparison';
      heading: string;
      leftLabel: string;
      rightLabel: string;
      rows: ComparisonRow[];
    }
  | {
      id: string;
      type: 'callout';
      variant: 'note' | 'caution' | 'misconception';
      heading: string;
      body: string;
      items?: string[];
    }
  | {
      id: string;
      type: 'takeaways';
      heading: string;
      items: string[];
    }
  | {
      id: string;
      type: 'quiz';
      heading: string;
      question: LessonQuizQuestion;
    };

export type Lesson = {
  id: string;
  moduleId: string;
  title: string;
  summary: string;
  readingTimeMinutes: number;
  lastReviewed?: string;
  reviewNote?: string;
  sections: LessonSection[];
  relatedLessonIds: string[];
  glossaryTermIds: string[];
};

export type GlossaryCategory =
  | 'Basics'
  | 'Institutions'
  | 'IPO & Primary Market'
  | 'Trading & Orders'
  | 'Accounts & Regulation'
  | 'Funds & Analysis'
  | 'Risk & Tax';

export type GlossaryTerm = {
  id: string;
  term: string;
  shortName?: string;
  category: GlossaryCategory;
  definition: string;
  everydayExample: string;
  relatedLessonIds: string[];
  relatedTermIds: string[];
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptRef: string;
};

export type Flashcard = {
  id: string;
  front: string;
  back: string;
  hint?: string;
};

export type TopicQuiz = {
  id: string;
  moduleId: string;
  stageId: StageId;
  title: string;
  description: string;
  questions: QuizQuestion[];
  flashcards: Flashcard[];
};

export type QuizAttemptSummary = {
  quizId: string;
  score: number;
  total: number;
  missedQuestionIds: string[];
  completedAt: string;
};

export type VirtualOrderSide = 'BUY' | 'SELL';
export type VirtualOrderMode = 'DELIVERY' | 'INTRADAY';
export type VirtualOrderType = 'MARKET' | 'LIMIT';

export type VirtualHolding = {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
};

export type VirtualTradeRecord = {
  id: string;
  timestamp: string;
  symbol: string;
  side: VirtualOrderSide;
  mode: VirtualOrderMode;
  orderType: VirtualOrderType;
  quantity: number;
  price: number;
  estimatedCharges: number;
  netTotal: number;
};

export type VirtualPortfolioState = {
  cashBalance: number;
  holdings: VirtualHolding[];
  history: VirtualTradeRecord[];
};

export type LearningProgress = {
  completedLessonIds: string[];
  completedQuizIds: string[];
  quizResults: Record<string, QuizAttemptSummary>;
  lastVisitedLessonId: string | null;
  lastVisitedLessonTitle?: string | null;
  updatedAt: string;
  schemaVersion: number;
};

export type DataSourceStatus = 'sample' | 'live' | 'historical' | 'simulated' | 'fallback';

export type MarketHighlight = {
  id: string;
  label: string;
  value: string;
  changeLabel: string;
  direction: 'up' | 'down' | 'flat';
  status: DataSourceStatus;
  sourceName: string;
  asOf: string;
  note: string;
};
