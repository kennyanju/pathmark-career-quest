import type {
  AgeBand,
  LocalizedText,
  OptionItem,
  Question,
  Region,
  RegionTextOverride,
} from "../types/assessment";

export function resolveLocalizedText(
  base: LocalizedText,
  ageBand: AgeBand,
  region?: Region,
  regionOverride?: RegionTextOverride,
): string {
  if (region && regionOverride?.[region]?.[ageBand]) {
    return regionOverride[region]![ageBand]!;
  }
  return base[ageBand];
}

export function resolveOptionLabel(
  option: OptionItem,
  ageBand: AgeBand,
  region: Region,
): string {
  if (option.labelByRegion?.[region]?.[ageBand]) {
    return option.labelByRegion[region]![ageBand]!;
  }
  if (option.labelByAge?.[ageBand]) {
    return option.labelByAge[ageBand]!;
  }
  return option.label;
}

export function resolveMcqOptions(
  question: Extract<Question, { kind: "mcq" }>,
  region: Region,
): OptionItem[] {
  if (question.optionsByRegion?.[region]) {
    return question.optionsByRegion[region]!;
  }
  return question.options;
}

export const RIASEC_LABELS: Record<
  "R" | "I" | "A" | "S" | "E" | "C",
  { name: string; short: string; description: string }
> = {
  R: {
    name: "Realistic (Builder)",
    short: "Hands-on",
    description: "Working with tools, hardware, nature, labs, or physical spaces.",
  },
  I: {
    name: "Investigative (Investigator)",
    short: "Analytical",
    description: "Researching, experimenting, coding, and solving complex puzzles.",
  },
  A: {
    name: "Artistic (Creator)",
    short: "Creative",
    description: "Designing interfaces, stories, spaces, visuals, or original concepts.",
  },
  S: {
    name: "Social (Helper)",
    short: "People-first",
    description: "Teaching, coaching, counselling, caring, and collaborating with people.",
  },
  E: {
    name: "Enterprising (Leader)",
    short: "Enterprising",
    description: "Pitching ideas, coordinating teams, negotiating, and launching projects.",
  },
  C: {
    name: "Conventional (Organizer)",
    short: "Structured",
    description: "Organizing budgets, records, systems, schedules, and quality checks.",
  },
};

export const BIG_FIVE_LABELS: Record<
  "openness" | "conscientiousness" | "extraversion" | "agreeableness" | "stability",
  { name: string; lowLabel: string; highLabel: string }
> = {
  openness: {
    name: "Curiosity & Openness",
    lowLabel: "Practical & grounded",
    highLabel: "Experimental & curious",
  },
  conscientiousness: {
    name: "Organization & Follow-Through",
    lowLabel: "Spontaneous & flexible",
    highLabel: "Structured & persistent",
  },
  extraversion: {
    name: "Social Energy",
    lowLabel: "Quiet & reflective",
    highLabel: "Outgoing & vocal",
  },
  agreeableness: {
    name: "Collaboration & Empathy",
    lowLabel: "Direct & debate-ready",
    highLabel: "Warm & consensus-building",
  },
  stability: {
    name: "Calm Under Pressure",
    lowLabel: "Sensitive to stakes",
    highLabel: "Steady under pressure",
  },
};

export const COGNITIVE_LABELS: Record<
  "pattern" | "verbal" | "quantitative" | "memory",
  { name: string; short: string }
> = {
  pattern: { name: "Pattern & Abstract Logic", short: "Pattern Logic" },
  verbal: { name: "Verbal & Reading Precision", short: "Verbal Reasoning" },
  quantitative: { name: "Numerical & Practical Maths", short: "Quantitative" },
  memory: { name: "Working Memory & Focus", short: "Memory Sprint" },
};
