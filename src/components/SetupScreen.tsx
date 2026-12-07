import { CAREERS } from "../data/careers";
import { CHAPTERS } from "../data/questions";
import type {
  AgeBand,
  PersistedSession,
  QuestDepth,
  Region,
  UserSetup,
} from "../types/assessment";

interface SetupScreenProps {
  setup: UserSetup;
  savedSession: PersistedSession | null;
  sharedError: string | null;
  onChangeSetup: (next: UserSetup) => void;
  onStartNew: () => void;
  onResumeSaved: () => void;
  onOpenAtlas: () => void;
}

const AGE_OPTIONS: Array<{
  value: AgeBand;
  title: string;
  sub: string;
}> = [
  {
    value: "10-13",
    title: "Ages 10 to 13",
    sub: "Everyday school examples, clear words, starter quests",
  },
  {
    value: "14-17",
    title: "Ages 14 to 17",
    sub: "GCSE / WAEC / JAMB / A-Level subject & club paths",
  },
  {
    value: "18+",
    title: "Ages 18+",
    sub: "University, apprenticeships, career pivots & adult roles",
  },
];

const REGION_OPTIONS: Array<{
  value: Region;
  title: string;
  sub: string;
}> = [
  {
    value: "nigeria",
    title: "Nigeria",
    sub: "₦ Naira problems, WAEC/JAMB/polytechnic & local hubs",
  },
  {
    value: "uk",
    title: "United Kingdom",
    sub: "£ Pounds problems, GCSE/A-Level/T-Level & apprenticeships",
  },
  {
    value: "global",
    title: "Both / International",
    sub: "Side-by-side Nigeria and UK career pathways",
  },
];

const DEPTH_OPTIONS: Array<{
  value: QuestDepth;
  title: string;
  sub: string;
}> = [
  {
    value: "quick",
    title: "Quick Quest (21 steps)",
    sub: "Around 4 to 5 minutes across all 6 chapters",
  },
  {
    value: "full",
    title: "Full Quest (32 steps)",
    sub: "Around 8 to 10 minutes for deeper trait & logic detail",
  },
];

export function SetupScreen({
  setup,
  savedSession,
  sharedError,
  onChangeSetup,
  onStartNew,
  onResumeSaved,
  onOpenAtlas,
}: SetupScreenProps) {
  const canResume = savedSession && !savedSession.completed && Object.keys(savedSession.answers).length > 0;

  return (
    <div>
      {sharedError && (
        <div className="notice-banner notice-error" role="alert">
          <strong>Shared link problem:</strong> {sharedError}
        </div>
      )}

      {canResume && (
        <div className="notice-banner" role="region" aria-label="Saved progress">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <div>
              <strong>Saved quest found</strong> ({Object.keys(savedSession.answers).length} answers
              recorded for ages {savedSession.setup.ageBand}).
            </div>
            <button type="button" className="btn btn-accent" onClick={onResumeSaved}>
              Resume Saved Quest
            </button>
          </div>
        </div>
      )}

      <div className="setup-layout">
        <section className="card card-elevated" aria-labelledby="setup-heading">
          <h1 id="setup-heading">Find careers that fit how you think and what you enjoy.</h1>
          <p className="lead-copy">
            PathMark blends personality traits, RIASEC work interests, short visual and word-number
            puzzles, a memory sprint, and priority tokens into six short chapters so the test
            stays engaging from start to finish.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onStartNew();
            }}
          >
            <div className="form-group">
              <label htmlFor="explorer-name" className="field-label">
                First name or nickname (optional)
              </label>
              <input
                id="explorer-name"
                type="text"
                className="text-input"
                maxLength={40}
                placeholder="Your name (e.g. Tobi, Maya)"
                value={setup.explorerName}
                onChange={(e) =>
                  onChangeSetup({ ...setup, explorerName: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <span className="field-label" id="age-band-label">
                1. Choose your age group
              </span>
              <div className="choice-grid" role="group" aria-labelledby="age-band-label">
                {AGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="selector-tile"
                    aria-pressed={setup.ageBand === opt.value}
                    onClick={() => onChangeSetup({ ...setup, ageBand: opt.value })}
                  >
                    <span className="selector-tile-title">{opt.title}</span>
                    <span className="selector-tile-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <span className="field-label" id="region-label">
                2. Choose your location context
              </span>
              <div className="choice-grid" role="group" aria-labelledby="region-label">
                {REGION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="selector-tile"
                    aria-pressed={setup.region === opt.value}
                    onClick={() => onChangeSetup({ ...setup, region: opt.value })}
                  >
                    <span className="selector-tile-title">{opt.title}</span>
                    <span className="selector-tile-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <span className="field-label" id="depth-label">
                3. Choose quest length
              </span>
              <div className="choice-grid-2" role="group" aria-labelledby="depth-label">
                {DEPTH_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="selector-tile"
                    aria-pressed={setup.depth === opt.value}
                    onClick={() => onChangeSetup({ ...setup, depth: opt.value })}
                  >
                    <span className="selector-tile-title">{opt.title}</span>
                    <span className="selector-tile-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="action-row" style={{ marginTop: "1.5rem" }}>
              <button type="submit" className="btn btn-primary">
                Begin Chapter 01
              </button>
              <button type="button" className="btn btn-secondary" onClick={onOpenAtlas}>
                Browse {CAREERS.length} Career Pathways
              </button>
            </div>
          </form>
        </section>

        <aside className="card" aria-labelledby="map-heading">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <h2 id="map-heading" style={{ marginBottom: 0 }}>Six-Chapter Field Map</h2>
            <span className="stamp stamp-amber">Ages {setup.ageBand}</span>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem", marginBottom: "1rem" }}>
            Each chapter changes how you answer so you never face a wall of identical bubbles.
            Your progress saves locally in this browser after every step.
          </p>

          <ol className="chapter-trail">
            {CHAPTERS.map((ch) => (
              <li key={ch.id} className="chapter-trail-item">
                <div className="chapter-num" aria-hidden="true">
                  {ch.number}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.96rem" }}>{ch.title}</div>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                    {ch.subtitleByAge[setup.ageBand]}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="card-inset" style={{ marginTop: "1rem", fontSize: "0.86rem" }}>
            <strong>Honest note on reasoning scores:</strong> Chapters 03 to 05 check practical
            pattern, verbal, number, and working-memory strengths to help match real tasks. They
            are guidance exercises, not a medical or clinical IQ diagnosis.
          </div>
        </aside>
      </div>
    </div>
  );
}
