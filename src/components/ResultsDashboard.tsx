import { useMemo, useState } from "react";
import { CAREERS } from "../data/careers";
import {
  BIG_FIVE_LABELS,
  COGNITIVE_LABELS,
  RIASEC_LABELS,
} from "../engine/localize";
import { encodeSharePayload, matchCareers } from "../engine/scoring";
import type {
  AgeBand,
  AssessmentScores,
  BigFiveTrait,
  CognitiveDomain,
  Region,
  WorkValue,
} from "../types/assessment";
import { CareerCard } from "./CareerCard";
import { RiasecRadarSvg } from "./RiasecRadarSvg";

interface ResultsDashboardProps {
  mode: "results" | "atlas";
  explorerName: string;
  ageBand: AgeBand;
  region: Region;
  scores: AssessmentScores | null;
  onRetake: () => void;
  onBackToSetup: () => void;
}

const CLUSTERS = [
  "All clusters",
  "Technology & Data",
  "Engineering & Green Infrastructure",
  "Health & Life Sciences",
  "Design & Storytelling",
  "Business, Law & Finance",
  "Education & Public Impact",
] as const;

const VALUE_LABELS: Record<WorkValue, string> = {
  autonomy: "Independence",
  teamwork: "People & Teamwork",
  creativity: "Originality & Making",
  stability: "Steady Security",
  impact: "Helping & Purpose",
};

export function ResultsDashboard({
  mode,
  explorerName,
  ageBand,
  region,
  scores,
  onRetake,
  onBackToSetup,
}: ResultsDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [clusterFilter, setClusterFilter] = useState<string>("All clusters");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const matches = useMemo(() => {
    if (!scores) return [];
    return matchCareers(scores, CAREERS);
  }, [scores]);

  const filteredAtlas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAREERS.filter((career) => {
      if (clusterFilter !== "All clusters" && career.cluster !== clusterFilter) {
        return false;
      }
      if (!q) return true;
      return (
        career.title.toLowerCase().includes(q) ||
        career.summary.toLowerCase().includes(q) ||
        career.cluster.toLowerCase().includes(q) ||
        career.nigeriaRoute.pathway.toLowerCase().includes(q) ||
        career.ukRoute.pathway.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, clusterFilter]);

  const handleCopyShareLink = async () => {
    if (!scores) return;
    try {
      const token = encodeSharePayload(explorerName, ageBand, region, scores);
      const url = `${window.location.origin}${window.location.pathname}?r=${token}`;
      await navigator.clipboard.writeText(url);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 3000);
    } catch {
      setCopyStatus("error");
      window.setTimeout(() => setCopyStatus("idle"), 4000);
    }
  };

  const displayName = explorerName.trim() || "Explorer";
  const regionLabel =
    region === "nigeria" ? "Nigeria" : region === "uk" ? "United Kingdom" : "Nigeria & UK";

  return (
    <div>
      {mode === "results" && scores ? (
        <>
          <section className="card card-elevated results-header-card" aria-labelledby="results-title">
            <div>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.65rem" }}>
                <span className="stamp stamp-teal">Ages {ageBand}</span>
                <span className="stamp">{regionLabel}</span>
                <span className="stamp stamp-amber">{scores.xp} XP</span>
                <span className="stamp stamp-rust">
                  Interest Code: {scores.topRiasec.join(" - ")}
                </span>
              </div>
              <h1 id="results-title" style={{ marginBottom: "0.4rem" }}>
                {displayName}'s Career &amp; Strengths Profile
              </h1>
              <p style={{ color: "var(--text-secondary)", maxWidth: "60ch", marginBottom: 0 }}>
                Your top interest style combines{" "}
                <strong>{RIASEC_LABELS[scores.topRiasec[0]].name}</strong>,{" "}
                <strong>{RIASEC_LABELS[scores.topRiasec[1]].name}</strong>, and{" "}
                <strong>{RIASEC_LABELS[scores.topRiasec[2]].name}</strong>.
              </p>
            </div>

            <div className="action-row no-print">
              <button type="button" className="btn btn-primary" onClick={handleCopyShareLink}>
                {copyStatus === "copied"
                  ? "Share Link Copied"
                  : copyStatus === "error"
                    ? "Copy Failed (Check Clipboard)"
                    : "Copy Share Link"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
                Print / Save PDF
              </button>
              <button type="button" className="btn btn-ghost" onClick={onRetake}>
                Retake Quest
              </button>
            </div>
          </section>

          <section aria-labelledby="top-matches-heading" style={{ marginBottom: "2.25rem" }}>
            <h2 id="top-matches-heading">Top 5 Career Matches</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1rem" }}>
              Ranked across your interests, personality style, reasoning exercises, and priority
              tokens. Open any card to compare Nigeria and UK pathways.
            </p>
            <div className="career-list">
              {matches.slice(0, 5).map((match, idx) => (
                <CareerCard
                  key={match.career.id}
                  career={match.career}
                  match={match}
                  rank={idx + 1}
                  ageBand={ageBand}
                  defaultRegion={region}
                />
              ))}
            </div>
          </section>

          <section className="results-grid-2" aria-label="Detailed psychometric and cognitive breakdown">
            <div className="card">
              <h2>Which of the six interest areas pulled you most?</h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                RIASEC measures what kinds of tasks keep your curiosity alive.
              </p>
              <RiasecRadarSvg scores={scores.riasec} />
              <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 0", display: "grid", gap: "0.45rem" }}>
                {(["R", "I", "A", "S", "E", "C"] as const).map((code) => (
                  <li
                    key={code}
                    style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}
                  >
                    <span>
                      <strong>{RIASEC_LABELS[code].name}</strong>
                    </span>
                    <span style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
                      {scores.riasec[code]}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div className="card">
                <h2>Personality Compass (Big Five)</h2>
                {(Object.keys(BIG_FIVE_LABELS) as BigFiveTrait[]).map((trait) => {
                  const val = scores.bigFive[trait];
                  const meta = BIG_FIVE_LABELS[trait];
                  return (
                    <div key={trait} className="bar-row">
                      <div className="bar-meta">
                        <span>{meta.name}</span>
                        <span style={{ fontVariantNumeric: "tabular-nums" }}>{val}%</span>
                      </div>
                      <div className="bar-track" aria-hidden="true">
                        <div className="bar-fill-teal" style={{ width: `${val}%` }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
                        <span>{meta.lowLabel}</span>
                        <span>{meta.highLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="card">
                <h2>Reasoning &amp; Focus Exercises</h2>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginBottom: "0.85rem" }}>
                  Scaled from your puzzle and sprint responses (guidance indicator, not an official IQ test).
                </p>
                {(Object.keys(COGNITIVE_LABELS) as CognitiveDomain[]).map((domain) => {
                  const val = scores.cognitive[domain];
                  const counts = scores.cognitiveAnswered[domain];
                  return (
                    <div key={domain} className="bar-row">
                      <div className="bar-meta">
                        <span>{COGNITIVE_LABELS[domain].name}</span>
                        <span style={{ fontVariantNumeric: "tabular-nums" }}>
                          {val}% ({counts.earned.toFixed(1).replace(/\.0$/, "")}/{counts.possible})
                        </span>
                      </div>
                      <div className="bar-track" aria-hidden="true">
                        <div className="bar-fill-rust" style={{ width: `${val}%` }} />
                      </div>
                    </div>
                  );
                })}

                <div style={{ marginTop: "1rem", paddingTop: "0.85rem", borderTop: "1.5px solid var(--border-subtle)" }}>
                  <strong style={{ display: "block", marginBottom: "0.4rem" }}>
                    Priority Token Split (out of 10):
                  </strong>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {(Object.keys(VALUE_LABELS) as WorkValue[]).map((key) => (
                      <span key={key} className="stamp">
                        {VALUE_LABELS[key]}: {scores.values[key]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="card card-elevated results-header-card" aria-labelledby="atlas-title">
          <div>
            <span className="stamp stamp-teal" style={{ marginBottom: "0.5rem" }}>
              Career Atlas
            </span>
            <h1 id="atlas-title" style={{ marginBottom: "0.4rem" }}>
              Explore All {CAREERS.length} Career Pathways (Nigeria &amp; UK)
            </h1>
            <p style={{ color: "var(--text-secondary)", maxWidth: "60ch", marginBottom: 0 }}>
              Showing guidance tailored for ages {ageBand}. Take the 6-chapter quest to rank
              these pathways against your personality, interests, and reasoning profile.
            </p>
          </div>
          <div className="action-row">
            <button type="button" className="btn btn-primary" onClick={onBackToSetup}>
              Take the Career Quest
            </button>
          </div>
        </section>
      )}

      <section aria-labelledby="atlas-browse-heading" className="card">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.75rem" }}>
          <h2 id="atlas-browse-heading" style={{ marginBottom: 0 }}>
            All Career Pathways ({filteredAtlas.length} of {CAREERS.length})
          </h2>
          <span style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
            Age context: {ageBand}
          </span>
        </div>

        <div className="filter-bar no-print">
          <div>
            <label htmlFor="career-search" className="field-label">
              Search by job title, skill, or exam (e.g. Solar, NHS, JAMB, Figma)
            </label>
            <input
              id="career-search"
              type="search"
              className="text-input"
              placeholder="Search careers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="cluster-filter" className="field-label">
              Filter by field
            </label>
            <select
              id="cluster-filter"
              className="select-input"
              value={clusterFilter}
              onChange={(e) => setClusterFilter(e.target.value)}
            >
              {CLUSTERS.map((cluster) => (
                <option key={cluster} value={cluster}>
                  {cluster}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredAtlas.length === 0 ? (
          <div className="notice-banner" role="status">
            <p style={{ marginBottom: "0.65rem" }}>
              No careers matched <strong>"{searchQuery}"</strong> in{" "}
              <strong>{clusterFilter}</strong>.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSearchQuery("");
                setClusterFilter("All clusters");
              }}
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <div className="atlas-grid">
            {filteredAtlas.map((career) => {
              const matchObj = matches.find((m) => m.career.id === career.id);
              return (
                <CareerCard
                  key={career.id}
                  career={career}
                  match={matchObj}
                  ageBand={ageBand}
                  defaultRegion={region}
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
