import { describe, expect, it } from "vitest";
import { CAREERS } from "../data/careers";
import { CHAPTERS, QUESTIONS } from "../data/questions";
import type { AnswerValue } from "../types/assessment";
import {
  computeScores,
  decodeSharePayload,
  encodeSharePayload,
  getActiveQuestions,
  matchCareers,
} from "./scoring";

describe("Question bank integrity", () => {
  it("covers all 6 chapters in both quick and full mode", () => {
    const quick = getActiveQuestions("quick");
    const full = getActiveQuestions("full");

    expect(quick.length).toBeGreaterThanOrEqual(18);
    expect(full.length).toBeGreaterThan(quick.length);

    for (const chapter of CHAPTERS) {
      expect(quick.some((q) => q.chapter === chapter.id)).toBe(true);
      expect(full.some((q) => q.chapter === chapter.id)).toBe(true);
    }
  });

  it("has exactly one correct answer for every cognitive MCQ and pattern question", () => {
    for (const q of QUESTIONS) {
      if (q.kind === "pattern_matrix") {
        const correctCount = q.options.filter((o) => o.isCorrect).length;
        expect(correctCount, `${q.id} pattern correct count`).toBe(1);
      }
      if (q.kind === "mcq") {
        const baseCorrect = q.options.filter((o) => o.isCorrect).length;
        expect(baseCorrect, `${q.id} base mcq correct count`).toBe(1);
        if (q.optionsByRegion) {
          for (const [region, opts] of Object.entries(q.optionsByRegion)) {
            const count = opts?.filter((o) => o.isCorrect).length ?? 0;
            expect(count, `${q.id} ${region} mcq correct count`).toBe(1);
          }
        }
      }
    }
  });

  it("contains zero em dashes in question and career copy", () => {
    const allText = JSON.stringify({ QUESTIONS, CAREERS, CHAPTERS });
    expect(allText.includes("—")).toBe(false);
  });
});

describe("Scoring and career matching", () => {
  it("ranks technical analytical careers higher for Investigative + Pattern Logic profiles", () => {
    const questions = getActiveQuestions("full");
    const answers: Record<string, AnswerValue> = {};

    for (const q of questions) {
      if (q.kind === "spectrum") {
        answers[q.id] = {
          kind: "spectrum",
          value: q.trait === "openness" || q.trait === "conscientiousness" ? (q.reverse ? 1 : 5) : 3,
        };
      } else if (q.kind === "choice") {
        const investigative =
          q.options.find((o) => (o.riasecWeights?.I ?? 0) > 0) ?? q.options[0];
        answers[q.id] = { kind: "choice", optionId: investigative.id };
      } else if (q.kind === "pattern_matrix") {
        const correct = q.options.find((o) => o.isCorrect)!;
        answers[q.id] = { kind: "pattern_matrix", optionId: correct.id, correct: true };
      } else if (q.kind === "mcq") {
        const correct = q.options.find((o) => o.isCorrect)!;
        answers[q.id] = { kind: "mcq", optionId: correct.id, correct: true };
      } else if (q.kind === "memory_sprint") {
        const seq = q.sequencesByAge["14-17"];
        answers[q.id] = { kind: "memory_sprint", entered: seq, expected: seq, accuracy: 1 };
      } else if (q.kind === "token_budget") {
        answers[q.id] = {
          kind: "token_budget",
          allocation: { autonomy: 3, teamwork: 1, creativity: 3, stability: 1, impact: 2 },
        };
      }
    }

    const scores = computeScores(questions, answers);
    expect(scores.topRiasec[0]).toBe("I");
    expect(scores.cognitive.pattern).toBe(100);

    const matches = matchCareers(scores);
    expect(matches).toHaveLength(CAREERS.length);
    const topFiveClusters = matches.slice(0, 5).map((m) => m.career.cluster);
    expect(
      topFiveClusters.some(
        (c) => c === "Technology & Data" || c === "Engineering & Green Infrastructure",
      ),
    ).toBe(true);
  });

  it("round-trips shareable result tokens cleanly", () => {
    const questions = getActiveQuestions("quick");
    const scores = computeScores(questions, {});
    const token = encodeSharePayload("Adaeze", "10-13", "nigeria", scores);
    const decoded = decodeSharePayload(token);

    expect(decoded).not.toBeNull();
    expect(decoded?.n).toBe("Adaeze");
    expect(decoded?.a).toBe("10-13");
    expect(decoded?.r).toBe("nigeria");
    expect(decoded?.s.xp).toBe(scores.xp);
  });
});
