import { useEffect, useMemo, useState } from "react";
import { QuestRunner } from "./components/QuestRunner";
import { ResultsDashboard } from "./components/ResultsDashboard";
import { SetupScreen } from "./components/SetupScreen";
import {
  computeScores,
  decodeSharePayload,
  getActiveQuestions,
} from "./engine/scoring";
import type {
  AnswerValue,
  AssessmentScores,
  PersistedSession,
  UserSetup,
} from "./types/assessment";

type AppView = "setup" | "quest" | "results" | "atlas";

const STORAGE_KEY = "pathmark_session_v1";
const THEME_KEY = "pathmark_theme_v1";

const DEFAULT_SETUP: UserSetup = {
  explorerName: "",
  ageBand: "14-17",
  region: "nigeria",
  depth: "quick",
};

function loadSavedSession(): PersistedSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedSession;
    if (!parsed || !parsed.setup || typeof parsed.currentIndex !== "number") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      return saved === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  const [view, setView] = useState<AppView>("setup");
  const [setup, setSetup] = useState<UserSetup>(DEFAULT_SETUP);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [savedSession, setSavedSession] = useState<PersistedSession | null>(() =>
    loadSavedSession(),
  );
  const [sharedScores, setSharedScores] = useState<AssessmentScores | null>(null);
  const [sharedError, setSharedError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [theme]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("r");
    if (!token) return;

    const decoded = decodeSharePayload(token);
    if (!decoded) {
      setSharedError(
        "The shared result link could not be decoded. You can start a fresh quest below.",
      );
      return;
    }

    setSetup({
      explorerName: decoded.n,
      ageBand: decoded.a,
      region: decoded.r,
      depth: "quick",
    });
    setSharedScores(decoded.s);
    setView("results");
  }, []);

  const activeQuestions = useMemo(
    () => getActiveQuestions(setup.depth),
    [setup.depth],
  );

  const persistProgress = (
    nextSetup: UserSetup,
    nextIndex: number,
    nextAnswers: Record<string, AnswerValue>,
    completed: boolean,
  ) => {
    const payload: PersistedSession = {
      setup: nextSetup,
      currentIndex: nextIndex,
      answers: nextAnswers,
      completed,
      updatedAt: new Date().toISOString(),
    };
    setSavedSession(payload);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleStartNew = () => {
    setSharedError(null);
    setSharedScores(null);
    setAnswers({});
    setCurrentIndex(0);
    persistProgress(setup, 0, {}, false);
    if (window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    setView("quest");
  };

  const handleResumeSaved = () => {
    if (!savedSession) return;
    setSharedError(null);
    setSharedScores(null);
    setSetup(savedSession.setup);
    setAnswers(savedSession.answers);
    const maxIdx = Math.max(
      0,
      getActiveQuestions(savedSession.setup.depth).length - 1,
    );
    setCurrentIndex(Math.min(savedSession.currentIndex, maxIdx));
    setView("quest");
  };

  const handleAnswer = (questionId: string, answer: AnswerValue) => {
    const nextAnswers = { ...answers, [questionId]: answer };
    setAnswers(nextAnswers);
    persistProgress(setup, currentIndex, nextAnswers, false);
  };

  const handleNavigate = (nextIndex: number) => {
    setCurrentIndex(nextIndex);
    persistProgress(setup, nextIndex, answers, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinish = () => {
    persistProgress(setup, currentIndex, answers, true);
    setSharedScores(null);
    setView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const computedScores = useMemo(() => {
    if (sharedScores) return sharedScores;
    if (Object.keys(answers).length === 0) return null;
    return computeScores(activeQuestions, answers);
  }, [sharedScores, answers, activeQuestions]);

  const hasResults = Boolean(computedScores) && (Boolean(sharedScores) || savedSession?.completed || view === "results");

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a
            href="#setup"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              setView("setup");
            }}
          >
            <span className="brand-stamp" aria-hidden="true">
              PM
            </span>
            <span>PathMark</span>
          </a>

          <nav className="header-nav" aria-label="Main navigation">
            <button
              type="button"
              className={`btn ${view === "setup" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setView("setup")}
            >
              Quest Setup
            </button>
            <button
              type="button"
              className={`btn ${view === "atlas" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setView("atlas")}
            >
              Career Atlas
            </button>
            {hasResults && (
              <button
                type="button"
                className={`btn ${view === "results" ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setView("results")}
              >
                My Results
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={theme === "dark"}
              onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
            >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" className="main-container" tabIndex={-1}>
        {view === "setup" && (
          <SetupScreen
            setup={setup}
            savedSession={savedSession}
            sharedError={sharedError}
            onChangeSetup={setSetup}
            onStartNew={handleStartNew}
            onResumeSaved={handleResumeSaved}
            onOpenAtlas={() => setView("atlas")}
          />
        )}

        {view === "quest" && (
          <QuestRunner
            setup={setup}
            questions={activeQuestions}
            currentIndex={currentIndex}
            answers={answers}
            onAnswer={handleAnswer}
            onNavigate={handleNavigate}
            onPauseExit={() => setView("setup")}
            onFinish={handleFinish}
          />
        )}

        {(view === "results" || view === "atlas") && (
          <ResultsDashboard
            mode={view === "results" && computedScores ? "results" : "atlas"}
            explorerName={setup.explorerName}
            ageBand={setup.ageBand}
            region={setup.region}
            scores={computedScores}
            onRetake={() => {
              setSharedScores(null);
              setView("setup");
            }}
            onBackToSetup={() => setView("setup")}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>
            PathMark Career &amp; Strengths Quest (Ages 10+, Nigeria &amp; UK pathways).
          </span>
          <span>
            Your answers stay in your browser unless you copy a share link.
          </span>
        </div>
      </footer>
    </div>
  );
}
export default App;
