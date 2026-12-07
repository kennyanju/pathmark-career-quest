import { CAREERS } from "../data/careers";
import { QUESTIONS } from "../data/questions";
import type {
  AgeBand,
  AnswerValue,
  AssessmentScores,
  BigFiveTrait,
  CareerMatch,
  CareerPathway,
  CognitiveDomain,
  QuestDepth,
  Question,
  Region,
  RiasecCode,
  WorkValue,
} from "../types/assessment";
import { BIG_FIVE_LABELS, COGNITIVE_LABELS, RIASEC_LABELS } from "./localize";

export function getActiveQuestions(depth: QuestDepth): Question[] {
  if (depth === "quick") {
    return QUESTIONS.filter((q) => q.inQuickMode);
  }
  return QUESTIONS;
}

const BIG_FIVE_KEYS: BigFiveTrait[] = [
  "openness",
  "conscientiousness",
  "extraversion",
  "agreeableness",
  "stability",
];

const RIASEC_KEYS: RiasecCode[] = ["R", "I", "A", "S", "E", "C"];
const COGNITIVE_KEYS: CognitiveDomain[] = ["pattern", "verbal", "quantitative", "memory"];
const VALUE_KEYS: WorkValue[] = ["autonomy", "teamwork", "creativity", "stability", "impact"];

export function computeScores(
  questions: Question[],
  answers: Record<string, AnswerValue>,
): AssessmentScores {
  const bigFiveAcc: Record<BigFiveTrait, { sum: number; count: number }> = {
    openness: { sum: 0, count: 0 },
    conscientiousness: { sum: 0, count: 0 },
    extraversion: { sum: 0, count: 0 },
    agreeableness: { sum: 0, count: 0 },
    stability: { sum: 0, count: 0 },
  };

  const riasecRaw: Record<RiasecCode, number> = {
    R: 0,
    I: 0,
    A: 0,
    S: 0,
    E: 0,
    C: 0,
  };

  const cognitiveTotals: Record<CognitiveDomain, { earned: number; possible: number }> = {
    pattern: { earned: 0, possible: 0 },
    verbal: { earned: 0, possible: 0 },
    quantitative: { earned: 0, possible: 0 },
    memory: { earned: 0, possible: 0 },
  };

  const values: Record<WorkValue, number> = {
    autonomy: 2,
    teamwork: 2,
    creativity: 2,
    stability: 2,
    impact: 2,
  };

  let xp = 0;

  for (const question of questions) {
    const answer = answers[question.id];
    if (!answer) continue;

    if (question.kind === "spectrum" && answer.kind === "spectrum") {
      const normalizedValue = question.reverse ? 6 - answer.value : answer.value;
      const pct = ((normalizedValue - 1) / 4) * 100;
      bigFiveAcc[question.trait].sum += pct;
      bigFiveAcc[question.trait].count += 1;
      xp += 20;
    } else if (question.kind === "choice" && answer.kind === "choice") {
      const chosen = question.options.find((opt) => opt.id === answer.optionId);
      if (chosen?.riasecWeights) {
        for (const [code, weight] of Object.entries(chosen.riasecWeights)) {
          const k = code as RiasecCode;
          riasecRaw[k] += weight ?? 0;
        }
      }
      if (chosen?.traitWeights) {
        for (const [trait, weight] of Object.entries(chosen.traitWeights)) {
          const t = trait as BigFiveTrait;
          bigFiveAcc[t].sum += Math.max(0, Math.min(100, 50 + (weight ?? 0) * 15));
          bigFiveAcc[t].count += 1;
        }
      }
      xp += 25;
    } else if (question.kind === "pattern_matrix" && answer.kind === "pattern_matrix") {
      cognitiveTotals.pattern.possible += 1;
      if (answer.correct) {
        cognitiveTotals.pattern.earned += 1;
        xp += 45;
      } else {
        xp += 25;
      }
    } else if (question.kind === "mcq" && answer.kind === "mcq") {
      cognitiveTotals[question.domain].possible += 1;
      if (answer.correct) {
        cognitiveTotals[question.domain].earned += 1;
        xp += 40;
      } else {
        xp += 20;
      }
    } else if (question.kind === "memory_sprint" && answer.kind === "memory_sprint") {
      cognitiveTotals.memory.possible += 1;
      cognitiveTotals.memory.earned += answer.accuracy;
      xp += Math.round(25 + answer.accuracy * 25);
    } else if (question.kind === "token_budget" && answer.kind === "token_budget") {
      for (const k of VALUE_KEYS) {
        values[k] = answer.allocation[k] ?? 0;
      }
      xp += 35;
    }
  }

  const bigFive = {} as Record<BigFiveTrait, number>;
  for (const trait of BIG_FIVE_KEYS) {
    const acc = bigFiveAcc[trait];
    bigFive[trait] = acc.count > 0 ? Math.round(acc.sum / acc.count) : 50;
  }

  const maxRiasec = Math.max(1, ...RIASEC_KEYS.map((k) => riasecRaw[k]));
  const riasec = {} as Record<RiasecCode, number>;
  for (const code of RIASEC_KEYS) {
    riasec[code] = Math.round((riasecRaw[code] / maxRiasec) * 100);
  }

  const sortedRiasec = [...RIASEC_KEYS].sort((a, b) => riasec[b] - riasec[a]);
  const topRiasec: [RiasecCode, RiasecCode, RiasecCode] = [
    sortedRiasec[0],
    sortedRiasec[1],
    sortedRiasec[2],
  ];

  const cognitive = {} as Record<CognitiveDomain, number>;
  for (const domain of COGNITIVE_KEYS) {
    const { earned, possible } = cognitiveTotals[domain];
    // Scale gently into 35..100 when answered so young learners are never discouraged with 0%
    cognitive[domain] = possible > 0 ? Math.round(35 + (earned / possible) * 65) : 50;
  }

  return {
    bigFive,
    riasec,
    topRiasec,
    cognitive,
    cognitiveAnswered: cognitiveTotals,
    values,
    xp,
  };
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function buildReasons(
  career: CareerPathway,
  scores: AssessmentScores,
  interestFit: number,
  personalityFit: number,
  cognitiveFit: number,
  valuesFit: number,
): string[] {
  const reasons: string[] = [];

  const matchedCodes = career.riasec.filter((code) => scores.riasec[code] >= 55);
  if (matchedCodes.length > 0) {
    const names = matchedCodes.slice(0, 2).map((c) => RIASEC_LABELS[c].short);
    reasons.push(
      `Strong ${names.join(" & ")} interest alignment (${interestFit}% interest match).`,
    );
  }

  const bestCog = [...COGNITIVE_KEYS].sort(
    (a, b) =>
      scores.cognitive[b] * career.cognitiveFocus[b] -
      scores.cognitive[a] * career.cognitiveFocus[a],
  )[0];
  if (cognitiveFit >= 65) {
    reasons.push(
      `Your ${COGNITIVE_LABELS[bestCog].short} score (${scores.cognitive[bestCog]}%) pairs well with daily tasks here.`,
    );
  }

  const closestTrait = [...BIG_FIVE_KEYS].sort(
    (a, b) =>
      Math.abs(scores.bigFive[a] - career.bigFiveIdeal[a]) -
      Math.abs(scores.bigFive[b] - career.bigFiveIdeal[b]),
  )[0];
  if (personalityFit >= 68) {
    reasons.push(
      `Your ${BIG_FIVE_LABELS[closestTrait].name} style fits how teams operate in this field.`,
    );
  }

  const topUserValue = [...VALUE_KEYS].sort((a, b) => scores.values[b] - scores.values[a])[0];
  if (valuesFit >= 65 && career.valueFocus[topUserValue] >= 2) {
    const labels: Record<WorkValue, string> = {
      autonomy: "independence",
      teamwork: "team collaboration",
      creativity: "originality",
      stability: "steady structure",
      impact: "helping & impact",
    };
    reasons.push(`Matches your priority on ${labels[topUserValue]}.`);
  }

  if (reasons.length === 0) {
    reasons.push(`Balanced blend across interests (${interestFit}%) and work style (${personalityFit}%).`);
  }

  return reasons.slice(0, 3);
}

export function matchCareers(
  scores: AssessmentScores,
  careers: CareerPathway[] = CAREERS,
): CareerMatch[] {
  const matches: CareerMatch[] = careers.map((career) => {
    // 1. Interest fit (weighted towards career's primary, secondary, tertiary RIASEC codes)
    const weights = [0.5, 0.3, 0.2];
    let weightedRiasec = 0;
    career.riasec.forEach((code, idx) => {
      weightedRiasec += (scores.riasec[code] ?? 40) * (weights[idx] ?? 0.15);
    });
    const interestFit = clamp(Math.round(weightedRiasec), 25, 99);

    // 2. Personality fit (100 - mean absolute difference from ideal trait profile)
    const traitDiffs = BIG_FIVE_KEYS.map((trait) =>
      Math.abs(scores.bigFive[trait] - career.bigFiveIdeal[trait]),
    );
    const meanTraitDiff = traitDiffs.reduce((a, b) => a + b, 0) / traitDiffs.length;
    const personalityFit = clamp(Math.round(100 - meanTraitDiff * 1.1), 30, 99);

    // 3. Cognitive fit (weighted match between user strengths and career focus)
    const totalCogWeight = COGNITIVE_KEYS.reduce((sum, k) => sum + career.cognitiveFocus[k], 0);
    const weightedCogUser = COGNITIVE_KEYS.reduce(
      (sum, k) => sum + scores.cognitive[k] * career.cognitiveFocus[k],
      0,
    );
    const cognitiveFit = clamp(Math.round(weightedCogUser / Math.max(1, totalCogWeight)), 35, 99);

    // 4. Values fit (cosine similarity between user's 10-token budget and career value profile)
    const dot = VALUE_KEYS.reduce(
      (sum, k) => sum + scores.values[k] * career.valueFocus[k],
      0,
    );
    const normU = Math.sqrt(
      VALUE_KEYS.reduce((sum, k) => sum + scores.values[k] ** 2, 0),
    );
    const normC = Math.sqrt(
      VALUE_KEYS.reduce((sum, k) => sum + career.valueFocus[k] ** 2, 0),
    );
    const cosine = normU > 0 && normC > 0 ? dot / (normU * normC) : 0.7;
    const valuesFit = clamp(Math.round(cosine * 100), 35, 99);

    const overallScore = Math.round(
      interestFit * 0.38 +
        personalityFit * 0.24 +
        cognitiveFit * 0.22 +
        valuesFit * 0.16,
    );

    const reasons = buildReasons(
      career,
      scores,
      interestFit,
      personalityFit,
      cognitiveFit,
      valuesFit,
    );

    return {
      career,
      overallScore,
      breakdown: {
        interestFit,
        personalityFit,
        cognitiveFit,
        valuesFit,
      },
      reasons,
    };
  });

  return matches.sort((a, b) => b.overallScore - a.overallScore);
}

export interface SharedResultPayload {
  n: string;
  a: AgeBand;
  r: Region;
  s: AssessmentScores;
}

export function encodeSharePayload(
  name: string,
  ageBand: AgeBand,
  region: Region,
  scores: AssessmentScores,
): string {
  const payload: SharedResultPayload = { n: name, a: ageBand, r: region, s: scores };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeSharePayload(token: string): SharedResultPayload | null {
  try {
    const padded = token.replace(/-/g, "+").replace(/_/g, "/") + "==".slice(0, (4 - (token.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as SharedResultPayload;
    if (!parsed || !parsed.s || !parsed.a || !parsed.r) return null;
    return parsed;
  } catch {
    return null;
  }
}
