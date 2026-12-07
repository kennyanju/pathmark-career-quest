import { useEffect, useRef, useState } from "react";
import type { AgeBand, AnswerValue, MemoryQuestion } from "../types/assessment";

interface MemorySprintProps {
  question: MemoryQuestion;
  ageBand: AgeBand;
  existingAnswer?: Extract<AnswerValue, { kind: "memory_sprint" }>;
  onComplete: (answer: Extract<AnswerValue, { kind: "memory_sprint" }>) => void;
}

type SprintPhase = "idle" | "playing" | "recall" | "done";

export function MemorySprint({
  question,
  ageBand,
  existingAnswer,
  onComplete,
}: MemorySprintProps) {
  const expected = question.sequencesByAge[ageBand];
  const stepMs = question.displayMsByAge[ageBand];

  const [phase, setPhase] = useState<SprintPhase>(existingAnswer ? "done" : "idle");
  const [litTile, setLitTile] = useState<number | null>(null);
  const [entered, setEntered] = useState<number[]>(existingAnswer?.entered ?? []);
  const [announcement, setAnnouncement] = useState<string>("");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setPhase(existingAnswer ? "done" : "idle");
    setLitTile(null);
    setEntered(existingAnswer?.entered ?? []);
    setAnnouncement("");
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [question.id, existingAnswer]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const playSignal = () => {
    clearTimers();
    setPhase("playing");
    setEntered([]);
    setLitTile(null);
    setAnnouncement(`Playing sequence of ${expected.length} tiles. Watch closely.`);

    expected.forEach((tileIndex, stepIdx) => {
      const startAt = 350 + stepIdx * (stepMs + 180);
      const t1 = window.setTimeout(() => {
        setLitTile(tileIndex);
      }, startAt);
      const t2 = window.setTimeout(() => {
        setLitTile(null);
      }, startAt + stepMs);
      timersRef.current.push(t1, t2);
    });

    const endAt = 350 + expected.length * (stepMs + 180) + 120;
    const tEnd = window.setTimeout(() => {
      setLitTile(null);
      setPhase("recall");
      setAnnouncement(
        `Now select ${expected.length} tiles in the order they lit up.`,
      );
    }, endAt);
    timersRef.current.push(tEnd);
  };

  const handleTileTap = (tileIndex: number) => {
    if (phase !== "recall") return;
    const nextEntered = [...entered, tileIndex];
    setEntered(nextEntered);

    if (nextEntered.length >= expected.length) {
      let exactMatches = 0;
      for (let i = 0; i < expected.length; i++) {
        if (nextEntered[i] === expected[i]) exactMatches += 1;
      }
      const accuracy = exactMatches / expected.length;
      setPhase("done");
      setAnnouncement(
        `Round recorded: ${exactMatches} of ${expected.length} positions matched.`,
      );
      onComplete({
        kind: "memory_sprint",
        entered: nextEntered,
        expected,
        accuracy,
      });
    }
  };

  const tiles = Array.from({ length: question.gridSize * question.gridSize }, (_, idx) => idx);

  const matchedCount =
    phase === "done"
      ? expected.reduce((sum, val, idx) => sum + (entered[idx] === val ? 1 : 0), 0)
      : 0;

  return (
    <div>
      <div className="notice-banner" role="status" aria-live="polite">
        {phase === "idle" && (
          <span>
            Ready: press <strong>Play Signal</strong>, watch {expected.length} tiles light up, then tap them back in order.
          </span>
        )}
        {phase === "playing" && (
          <span>
            <strong>Watching signal...</strong> Do not tap yet ({expected.length} steps).
          </span>
        )}
        {phase === "recall" && (
          <span>
            <strong>Your turn:</strong> tap tile {entered.length + 1} of {expected.length}.
          </span>
        )}
        {phase === "done" && (
          <span>
            <strong>Recorded:</strong> {matchedCount} of {expected.length} exact positions matched.
          </span>
        )}
      </div>

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <div className="memory-board" role="group" aria-label="3 by 3 signal grid">
        {tiles.map((tileIdx) => {
          const isLit = litTile === tileIdx;
          const pickOrder = entered.indexOf(tileIdx);
          const isPicked = pickOrder !== -1 && (phase === "recall" || phase === "done");

          let className = "memory-tile";
          if (isLit) className += " memory-tile-lit";
          else if (isPicked) className += " memory-tile-picked";

          return (
            <button
              key={tileIdx}
              type="button"
              className={className}
              disabled={phase !== "recall"}
              aria-label={`Grid tile ${tileIdx + 1}${isPicked ? `, selected` : ""}`}
              onClick={() => handleTileTap(tileIdx)}
            >
              {tileIdx + 1}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
        {phase === "idle" && (
          <button type="button" className="btn btn-accent" onClick={playSignal}>
            Play Signal ({expected.length} steps)
          </button>
        )}
        {phase === "done" && (
          <button type="button" className="btn btn-secondary" onClick={playSignal}>
            Retry This Round
          </button>
        )}
      </div>
    </div>
  );
}
