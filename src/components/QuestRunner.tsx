import { useMemo, useState } from "react";
import { CHAPTERS } from "../data/questions";
import {
  RIASEC_LABELS,
  resolveLocalizedText,
  resolveMcqOptions,
  resolveOptionLabel,
} from "../engine/localize";
import { computeScores } from "../engine/scoring";
import type {
  AnswerValue,
  ChapterId,
  Question,
  UserSetup,
  WorkValue,
} from "../types/assessment";
import { MemorySprint } from "./MemorySprint";
import { PatternTileSvg } from "./PatternTileSvg";

interface QuestRunnerProps {
  setup: UserSetup;
  questions: Question[];
  currentIndex: number;
  answers: Record<string, AnswerValue>;
  onAnswer: (questionId: string, answer: AnswerValue) => void;
  onNavigate: (nextIndex: number) => void;
  onPauseExit: () => void;
  onFinish: () => void;
}

const DEFAULT_TOKENS: Record<WorkValue, number> = {
  autonomy: 2,
  teamwork: 2,
  creativity: 2,
  stability: 2,
  impact: 2,
};

export function QuestRunner({
  setup,
  questions,
  currentIndex,
  answers,
  onAnswer,
  onNavigate,
  onPauseExit,
  onFinish,
}: QuestRunnerProps) {
  const [checkpointChapter, setCheckpointChapter] = useState<ChapterId | null>(null);
  const [showCognitiveHint, setShowCognitiveHint] = useState<boolean>(false);

  const question = questions[currentIndex];
  const chapterMeta = CHAPTERS.find((c) => c.id === question.chapter)!;
  const currentAnswer = answers[question.id];

  const liveScores = useMemo(
    () => computeScores(questions, answers),
    [questions, answers],
  );

  const chapterIndex = CHAPTERS.findIndex((c) => c.id === question.chapter);
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  const isAnswered = useMemo(() => {
    if (!currentAnswer) return false;
    if (currentAnswer.kind === "token_budget") {
      const total = Object.values(currentAnswer.allocation).reduce((a, b) => a + b, 0);
      return total === (question.kind === "token_budget" ? question.totalTokens : 10);
    }
    return true;
  }, [currentAnswer, question]);

  const handleNext = () => {
    setShowCognitiveHint(false);
    const nextIdx = currentIndex + 1;
    if (nextIdx >= questions.length) {
      onFinish();
      return;
    }

    const nextQ = questions[nextIdx];
    if (nextQ.chapter !== question.chapter) {
      setCheckpointChapter(question.chapter);
    } else {
      onNavigate(nextIdx);
    }
  };

  const handleContinueFromCheckpoint = () => {
    setCheckpointChapter(null);
    onNavigate(currentIndex + 1);
  };

  const handleBack = () => {
    setShowCognitiveHint(false);
    if (checkpointChapter) {
      setCheckpointChapter(null);
      return;
    }
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  };

  if (checkpointChapter) {
    const doneMeta = CHAPTERS.find((c) => c.id === checkpointChapter)!;
    const nextMeta = CHAPTERS[CHAPTERS.findIndex((c) => c.id === checkpointChapter) + 1];

    let checkpointInsight = `You have earned ${liveScores.xp} XP across ${answeredCount} completed steps.`;
    if (checkpointChapter === "interests") {
      const top = liveScores.topRiasec[0];
      checkpointInsight = `Early interest signal: ${RIASEC_LABELS[top].name} (${RIASEC_LABELS[top].description})`;
    } else if (checkpointChapter === "personality") {
      checkpointInsight =
        liveScores.bigFive.openness >= 65
          ? "You lean toward exploring new angles and open-ended ideas."
          : "You lean toward clear, practical structure you can rely on.";
    } else if (checkpointChapter === "patterns") {
      checkpointInsight = `Pattern Arena complete! Next up is ${nextMeta.title}, tailored for ${setup.region === "nigeria" ? "Nigeria" : setup.region === "uk" ? "the UK" : "international"} examples.`;
    }

    return (
      <div className="quest-wrap">
        <section className="card card-elevated checkpoint-card" aria-labelledby="checkpoint-title">
          <span className="stamp stamp-teal" style={{ marginBottom: "0.75rem" }}>
            Chapter {doneMeta.number} Complete
          </span>
          <h1 id="checkpoint-title">Take a 10-second breather</h1>
          <p className="lead-copy">{checkpointInsight}</p>

          <div className="card-inset" style={{ marginBottom: "1.25rem" }}>
            <strong>Up next: Chapter {nextMeta.number}: {nextMeta.title}</strong>
            <div style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>
              {nextMeta.subtitleByAge[setup.ageBand]}
            </div>
          </div>

          <div className="action-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleContinueFromCheckpoint}
            >
              Start Chapter {nextMeta.number}
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleBack}>
              Review Last Step
            </button>
            <button type="button" className="btn btn-ghost" onClick={onPauseExit}>
              Save &amp; Pause
            </button>
          </div>
        </section>
      </div>
    );
  }

  const promptText = resolveLocalizedText(
    question.prompt,
    setup.ageBand,
    setup.region,
    question.promptByRegion,
  );

  const tokenAllocation: Record<WorkValue, number> =
    currentAnswer?.kind === "token_budget"
      ? currentAnswer.allocation
      : DEFAULT_TOKENS;

  const tokensUsed = Object.values(tokenAllocation).reduce((a, b) => a + b, 0);

  return (
    <div className="quest-wrap">
      <div className="quest-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <span className="stamp stamp-rust">
            Chapter {chapterMeta.number}: {chapterMeta.title}
          </span>
          <span className="stamp">
            Step {currentIndex + 1} / {questions.length}
          </span>
          <span className="stamp stamp-amber">{liveScores.xp} XP</span>
        </div>

        <button type="button" className="btn btn-ghost" onClick={onPauseExit}>
          Save &amp; Pause
        </button>
      </div>

      <div className="chapter-strip" aria-label="Chapter progress">
        {CHAPTERS.map((ch, idx) => {
          let cls = "chapter-pip";
          if (idx < chapterIndex) cls += " chapter-pip-done";
          else if (idx === chapterIndex) cls += " chapter-pip-active";
          return (
            <div key={ch.id} className={cls} aria-current={idx === chapterIndex ? "step" : undefined}>
              {ch.number} {ch.stampLabel}
            </div>
          );
        })}
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPct}
        aria-label="Quest progress"
      >
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <section className="card card-elevated" aria-labelledby="question-prompt">
        <h1 id="question-prompt" className="question-prompt">
          {promptText}
        </h1>

        {question.kind === "spectrum" && (
          <div>
            <div className="spectrum-anchors">
              <span>{question.leftAnchor[setup.ageBand]}</span>
              <span>{question.rightAnchor[setup.ageBand]}</span>
            </div>
            <div className="spectrum-grid" role="group" aria-label="Choose how well this fits you">
              {([1, 2, 3, 4, 5] as const).map((val, idx) => (
                <button
                  key={val}
                  type="button"
                  className="spectrum-btn"
                  aria-label={`${val}: ${question.labels[idx]}`}
                  aria-pressed={currentAnswer?.kind === "spectrum" && currentAnswer.value === val}
                  onClick={() => onAnswer(question.id, { kind: "spectrum", value: val })}
                >
                  <span className="spectrum-num">{val}</span>
                  <span className="spectrum-lbl">{question.labels[idx]}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {question.kind === "choice" && (
          <div className="option-stack" role="group" aria-label="Pick one option">
            {question.options.map((opt, idx) => {
              const label = resolveOptionLabel(opt, setup.ageBand, setup.region);
              const selected =
                currentAnswer?.kind === "choice" && currentAnswer.optionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="option-btn"
                  aria-pressed={selected}
                  onClick={() =>
                    onAnswer(question.id, { kind: "choice", optionId: opt.id })
                  }
                >
                  <span className="option-key">{String.fromCharCode(65 + idx)}</span>
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {question.kind === "pattern_matrix" && (
          <div>
            <div
              className={`matrix-grid matrix-cols-${question.gridCols}`}
              role="region"
              aria-label="Pattern puzzle tiles"
            >
              {question.cells.map((cell, idx) => (
                <div
                  key={idx}
                  className={`matrix-cell ${cell === null ? "matrix-cell-missing" : ""}`}
                >
                  {cell === null ? (
                    <span aria-label="Missing tile">?</span>
                  ) : (
                    <PatternTileSvg spec={cell} size={64} />
                  )}
                </div>
              ))}
            </div>

            <div className="option-grid-2" role="group" aria-label="Choose the missing tile">
              {question.options.map((opt) => {
                const selected =
                  currentAnswer?.kind === "pattern_matrix" &&
                  currentAnswer.optionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className="pattern-option-btn"
                    aria-pressed={selected}
                    onClick={() => {
                      onAnswer(question.id, {
                        kind: "pattern_matrix",
                        optionId: opt.id,
                        correct: Boolean(opt.isCorrect),
                      });
                      setShowCognitiveHint(true);
                    }}
                  >
                    {opt.visual && <PatternTileSvg spec={opt.visual} size={64} />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {showCognitiveHint && currentAnswer?.kind === "pattern_matrix" && (
              <div className="notice-banner" style={{ marginTop: "1rem", marginBottom: 0 }} role="status">
                <strong>{currentAnswer.correct ? "Spot on!" : "Good try."}</strong>{" "}
                {question.explanation[setup.ageBand]}
              </div>
            )}
          </div>
        )}

        {question.kind === "mcq" && (
          <div>
            <div className="option-stack" role="group" aria-label="Answer options">
              {resolveMcqOptions(question, setup.region).map((opt, idx) => {
                const label = resolveOptionLabel(opt, setup.ageBand, setup.region);
                const selected =
                  currentAnswer?.kind === "mcq" && currentAnswer.optionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className="option-btn"
                    aria-pressed={selected}
                    onClick={() => {
                      onAnswer(question.id, {
                        kind: "mcq",
                        optionId: opt.id,
                        correct: Boolean(opt.isCorrect),
                      });
                      setShowCognitiveHint(true);
                    }}
                  >
                    <span className="option-key">{String.fromCharCode(65 + idx)}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {showCognitiveHint && currentAnswer?.kind === "mcq" && (
              <div className="notice-banner" style={{ marginTop: "1rem", marginBottom: 0 }} role="status">
                <strong>{currentAnswer.correct ? "Correct!" : "Logged."}</strong>{" "}
                {resolveLocalizedText(
                  question.explanation,
                  setup.ageBand,
                  setup.region,
                  question.explanationByRegion,
                )}
              </div>
            )}
          </div>
        )}

        {question.kind === "memory_sprint" && (
          <MemorySprint
            question={question}
            ageBand={setup.ageBand}
            existingAnswer={
              currentAnswer?.kind === "memory_sprint" ? currentAnswer : undefined
            }
            onComplete={(ans) => onAnswer(question.id, ans)}
          />
        )}

        {question.kind === "token_budget" && (
          <div>
            <div
              className="notice-banner"
              role="status"
              aria-live="polite"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}
            >
              <span>
                Tokens allocated: <strong>{tokensUsed} / {question.totalTokens}</strong>
              </span>
              {tokensUsed !== question.totalTokens && (
                <span>
                  Assign {question.totalTokens - tokensUsed} more token
                  {question.totalTokens - tokensUsed === 1 ? "" : "s"} to continue.
                </span>
              )}
              {!currentAnswer && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    onAnswer(question.id, {
                      kind: "token_budget",
                      allocation: { ...tokenAllocation },
                    })
                  }
                >
                  Confirm Balanced Split (2 each)
                </button>
              )}
            </div>

            <div className="option-stack">
              {question.buckets.map((bucket) => {
                const count = tokenAllocation[bucket.key];
                const remaining = question.totalTokens - tokensUsed;
                return (
                  <div key={bucket.key} className="budget-row">
                    <div>
                      <div style={{ fontWeight: 800 }}>{bucket.title}</div>
                      <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                        {bucket.description[setup.ageBand]}
                      </div>
                    </div>
                    <div className="stepper">
                      <button
                        type="button"
                        className="stepper-btn"
                        aria-label={`Decrease ${bucket.title}`}
                        disabled={count <= 0}
                        onClick={() => {
                          const next = { ...tokenAllocation, [bucket.key]: count - 1 };
                          onAnswer(question.id, { kind: "token_budget", allocation: next });
                        }}
                      >
                        -
                      </button>
                      <span className="stepper-val" aria-live="polite">
                        {count}
                      </span>
                      <button
                        type="button"
                        className="stepper-btn"
                        aria-label={`Increase ${bucket.title}`}
                        disabled={remaining <= 0}
                        onClick={() => {
                          const next = { ...tokenAllocation, [bucket.key]: count + 1 };
                          onAnswer(question.id, { kind: "token_budget", allocation: next });
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="quest-footer">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={currentIndex === 0}
            onClick={handleBack}
          >
            Back
          </button>

          <button
            type="button"
            className="btn btn-primary"
            disabled={!isAnswered}
            onClick={handleNext}
          >
            {currentIndex + 1 === questions.length ? "View Career Matches" : "Continue"}
          </button>
        </div>
      </section>
    </div>
  );
}
