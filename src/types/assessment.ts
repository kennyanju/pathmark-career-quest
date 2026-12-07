export type AgeBand = "10-13" | "14-17" | "18+";

export type Region = "nigeria" | "uk" | "global";

export type QuestDepth = "quick" | "full";

export type BigFiveTrait =
  | "openness"
  | "conscientiousness"
  | "extraversion"
  | "agreeableness"
  | "stability";

export type RiasecCode = "R" | "I" | "A" | "S" | "E" | "C";

export type CognitiveDomain = "pattern" | "verbal" | "quantitative" | "memory";

export type WorkValue =
  | "autonomy"
  | "teamwork"
  | "creativity"
  | "stability"
  | "impact";

export type ChapterId =
  | "personality"
  | "interests"
  | "patterns"
  | "wordnumber"
  | "memory"
  | "values";

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  title: string;
  subtitleByAge: Record<AgeBand, string>;
  stampLabel: string;
  estimatedMinutes: number;
}

export interface LocalizedText {
  "10-13": string;
  "14-17": string;
  "18+": string;
}

export interface RegionTextOverride {
  nigeria?: Partial<LocalizedText>;
  uk?: Partial<LocalizedText>;
  global?: Partial<LocalizedText>;
}

export interface OptionItem {
  id: string;
  label: string;
  labelByAge?: Partial<LocalizedText>;
  labelByRegion?: RegionTextOverride;
  hint?: string;
  traitWeights?: Partial<Record<BigFiveTrait, number>>;
  riasecWeights?: Partial<Record<RiasecCode, number>>;
  isCorrect?: boolean;
  visual?: PatternCellSpec;
}

export type PatternShape = "circle" | "triangle" | "square" | "diamond" | "hex";
export type PatternFill = "solid" | "outline" | "striped";

export interface PatternCellSpec {
  shape: PatternShape;
  fill: PatternFill;
  count: 1 | 2 | 3 | 4;
  rotation: 0 | 45 | 90 | 135 | 180 | 270;
  accent?: boolean;
}

export interface BaseQuestion {
  id: string;
  chapter: ChapterId;
  inQuickMode: boolean;
  prompt: LocalizedText;
  promptByRegion?: RegionTextOverride;
  helper?: LocalizedText;
  helperByRegion?: RegionTextOverride;
}

export interface SpectrumQuestion extends BaseQuestion {
  kind: "spectrum";
  trait: BigFiveTrait;
  reverse?: boolean;
  leftAnchor: LocalizedText;
  rightAnchor: LocalizedText;
  labels: [string, string, string, string, string];
}

export interface ChoiceQuestion extends BaseQuestion {
  kind: "choice";
  selectionMode: "single";
  options: OptionItem[];
}

export interface PatternQuestion extends BaseQuestion {
  kind: "pattern_matrix";
  domain: "pattern";
  gridCols: 3 | 4;
  cells: Array<PatternCellSpec | null>;
  options: OptionItem[];
  explanation: LocalizedText;
}

export interface McqQuestion extends BaseQuestion {
  kind: "mcq";
  domain: "verbal" | "quantitative";
  options: OptionItem[];
  optionsByRegion?: Partial<Record<Region, OptionItem[]>>;
  explanation: LocalizedText;
  explanationByRegion?: RegionTextOverride;
}

export interface MemoryQuestion extends BaseQuestion {
  kind: "memory_sprint";
  domain: "memory";
  gridSize: 3 | 4;
  sequencesByAge: Record<AgeBand, number[]>;
  displayMsByAge: Record<AgeBand, number>;
}

export interface TokenBudgetQuestion extends BaseQuestion {
  kind: "token_budget";
  totalTokens: number;
  buckets: Array<{
    key: WorkValue;
    title: string;
    description: LocalizedText;
  }>;
}

export type Question =
  | SpectrumQuestion
  | ChoiceQuestion
  | PatternQuestion
  | McqQuestion
  | MemoryQuestion
  | TokenBudgetQuestion;

export type AnswerValue =
  | { kind: "spectrum"; value: 1 | 2 | 3 | 4 | 5 }
  | { kind: "choice"; optionId: string }
  | { kind: "pattern_matrix"; optionId: string; correct: boolean }
  | { kind: "mcq"; optionId: string; correct: boolean }
  | { kind: "memory_sprint"; entered: number[]; expected: number[]; accuracy: number }
  | { kind: "token_budget"; allocation: Record<WorkValue, number> };

export interface UserSetup {
  explorerName: string;
  ageBand: AgeBand;
  region: Region;
  depth: QuestDepth;
}

export interface CareerPathway {
  id: string;
  title: string;
  cluster:
    | "Technology & Data"
    | "Engineering & Green Infrastructure"
    | "Health & Life Sciences"
    | "Design & Storytelling"
    | "Business, Law & Finance"
    | "Education & Public Impact";
  summary: string;
  summaryByAge: Record<AgeBand, string>;
  riasec: RiasecCode[];
  bigFiveIdeal: Record<BigFiveTrait, number>;
  cognitiveFocus: Record<CognitiveDomain, number>;
  valueFocus: Record<WorkValue, number>;
  dayToDay: string[];
  nigeriaRoute: {
    subjects: string;
    pathway: string;
    localContext: string;
  };
  ukRoute: {
    subjects: string;
    pathway: string;
    localContext: string;
  };
  starterByAge: Record<AgeBand, string[]>;
}

export interface AssessmentScores {
  bigFive: Record<BigFiveTrait, number>;
  riasec: Record<RiasecCode, number>;
  topRiasec: [RiasecCode, RiasecCode, RiasecCode];
  cognitive: Record<CognitiveDomain, number>;
  cognitiveAnswered: Record<CognitiveDomain, { earned: number; possible: number }>;
  values: Record<WorkValue, number>;
  xp: number;
}

export interface CareerMatch {
  career: CareerPathway;
  overallScore: number;
  breakdown: {
    interestFit: number;
    personalityFit: number;
    cognitiveFit: number;
    valuesFit: number;
  };
  reasons: string[];
}

export interface PersistedSession {
  setup: UserSetup;
  currentIndex: number;
  answers: Record<string, AnswerValue>;
  completed: boolean;
  updatedAt: string;
}
