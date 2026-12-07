import { useState } from "react";
import type { AgeBand, CareerMatch, CareerPathway, Region } from "../types/assessment";

interface CareerCardProps {
  career: CareerPathway;
  match?: CareerMatch;
  rank?: number;
  ageBand: AgeBand;
  defaultRegion: Region;
}

type DetailTab = "nigeria" | "uk" | "starter";

export function CareerCard({
  career,
  match,
  rank,
  ageBand,
  defaultRegion,
}: CareerCardProps) {
  const initialTab: DetailTab =
    defaultRegion === "uk" ? "uk" : defaultRegion === "nigeria" ? "nigeria" : "starter";

  const [activeTab, setActiveTab] = useState<DetailTab>(initialTab);
  const [expanded, setExpanded] = useState<boolean>(rank !== undefined ? rank <= 3 : false);

  const tabPrefix = `${career.id}-${rank ?? "atlas"}`;

  return (
    <article className={`card ${rank === 1 ? "card-elevated" : ""}`}>
      <div className="career-card-top">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.35rem" }}>
            {rank !== undefined && (
              <span className={`stamp ${rank === 1 ? "stamp-amber" : "stamp-teal"}`}>
                Match #{rank}
              </span>
            )}
            <span className="stamp">{career.cluster}</span>
            <span className="stamp">{career.riasec.join(" / ")}</span>
          </div>
          <h3 style={{ marginBottom: "0.25rem", fontSize: "1.28rem" }}>{career.title}</h3>
        </div>

        {match && (
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "1.55rem", fontWeight: 800, fontVariantNumeric: "tabular-nums", color: "var(--core-teal)" }}>
              {match.overallScore}%
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>Overall fit</div>
          </div>
        )}
      </div>

      <p style={{ marginBottom: "0.75rem" }}>{career.summaryByAge[ageBand]}</p>

      {match && (
        <>
          <div className="fit-pills" aria-label="Fit breakdown">
            <div className="fit-cell">
              <div className="fit-cell-label">Interest</div>
              <div className="fit-cell-val">{match.breakdown.interestFit}%</div>
            </div>
            <div className="fit-cell">
              <div className="fit-cell-label">Personality</div>
              <div className="fit-cell-val">{match.breakdown.personalityFit}%</div>
            </div>
            <div className="fit-cell">
              <div className="fit-cell-label">Reasoning</div>
              <div className="fit-cell-val">{match.breakdown.cognitiveFit}%</div>
            </div>
            <div className="fit-cell">
              <div className="fit-cell-label">Values</div>
              <div className="fit-cell-val">{match.breakdown.valuesFit}%</div>
            </div>
          </div>

          <ul style={{ margin: "0 0 0.9rem", paddingLeft: "1.2rem", color: "var(--text-secondary)" }}>
            {match.reasons.map((reason, i) => (
              <li key={i}>{reason}</li>
            ))}
          </ul>
        </>
      )}

      <div className="no-print">
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Hide Nigeria & UK Pathways" : "Show Nigeria, UK & Age Next Steps"}
        </button>
      </div>

      {expanded && (
        <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1.5px solid var(--border-subtle)" }}>
          <div style={{ marginBottom: "0.85rem" }}>
            <strong>What people in this role actually do:</strong>
            <ul style={{ margin: "0.35rem 0 0", paddingLeft: "1.2rem", color: "var(--text-secondary)" }}>
              {career.dayToDay.map((task, idx) => (
                <li key={idx}>{task}</li>
              ))}
            </ul>
          </div>

          <div
            className="tab-row no-print"
            role="tablist"
            aria-label={`Pathways for ${career.title}`}
          >
            <button
              type="button"
              role="tab"
              id={`${tabPrefix}-tab-nigeria`}
              aria-selected={activeTab === "nigeria"}
              aria-controls={`${tabPrefix}-panel-nigeria`}
              className="tab-btn"
              onClick={() => setActiveTab("nigeria")}
            >
              Nigeria Pathway
            </button>
            <button
              type="button"
              role="tab"
              id={`${tabPrefix}-tab-uk`}
              aria-selected={activeTab === "uk"}
              aria-controls={`${tabPrefix}-panel-uk`}
              className="tab-btn"
              onClick={() => setActiveTab("uk")}
            >
              UK Pathway
            </button>
            <button
              type="button"
              role="tab"
              id={`${tabPrefix}-tab-starter`}
              aria-selected={activeTab === "starter"}
              aria-controls={`${tabPrefix}-panel-starter`}
              className="tab-btn"
              onClick={() => setActiveTab("starter")}
            >
              Next Steps (Ages {ageBand})
            </button>
          </div>

          <div
            role="tabpanel"
            id={`${tabPrefix}-panel-nigeria`}
            aria-labelledby={`${tabPrefix}-tab-nigeria`}
            hidden={activeTab !== "nigeria"}
            className="card-inset"
          >
            <p style={{ marginBottom: "0.4rem" }}>
              <strong>Key subjects:</strong> {career.nigeriaRoute.subjects}
            </p>
            <p style={{ marginBottom: "0.4rem" }}>
              <strong>Study &amp; training route:</strong> {career.nigeriaRoute.pathway}
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Where it is growing:</strong> {career.nigeriaRoute.localContext}
            </p>
          </div>

          <div
            role="tabpanel"
            id={`${tabPrefix}-panel-uk`}
            aria-labelledby={`${tabPrefix}-tab-uk`}
            hidden={activeTab !== "uk"}
            className="card-inset"
          >
            <p style={{ marginBottom: "0.4rem" }}>
              <strong>Key subjects:</strong> {career.ukRoute.subjects}
            </p>
            <p style={{ marginBottom: "0.4rem" }}>
              <strong>Study &amp; apprenticeship route:</strong> {career.ukRoute.pathway}
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Where it is growing:</strong> {career.ukRoute.localContext}
            </p>
          </div>

          <div
            role="tabpanel"
            id={`${tabPrefix}-panel-starter`}
            aria-labelledby={`${tabPrefix}-tab-starter`}
            hidden={activeTab !== "starter"}
            className="card-inset"
          >
            <strong>Things to try now (Ages {ageBand}):</strong>
            <ul style={{ margin: "0.4rem 0 0", paddingLeft: "1.2rem" }}>
              {career.starterByAge[ageBand].map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}
