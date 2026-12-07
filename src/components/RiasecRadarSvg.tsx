import type { RiasecCode } from "../types/assessment";
import { RIASEC_LABELS } from "../engine/localize";

interface RiasecRadarSvgProps {
  scores: Record<RiasecCode, number>;
}

const CODES: RiasecCode[] = ["R", "I", "A", "S", "E", "C"];

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function RiasecRadarSvg({ scores }: RiasecRadarSvgProps) {
  const cx = 160;
  const cy = 148;
  const maxR = 96;
  const rings = [0.25, 0.5, 0.75, 1];

  const dataPoints = CODES.map((code, i) => {
    const val = Math.max(12, scores[code] ?? 0) / 100;
    const angle = i * 60;
    return polarToCartesian(cx, cy, maxR * val, angle);
  });

  const polygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <svg
      width="320"
      height="296"
      viewBox="0 0 320 296"
      style={{ width: "100%", maxWidth: "340px", height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label="Hexagon chart comparing Realistic, Investigative, Artistic, Social, Enterprising, and Conventional interest scores."
    >
      {rings.map((ratio) => {
        const pts = CODES.map((_, i) => {
          const p = polarToCartesian(cx, cy, maxR * ratio, i * 60);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(" ");
        return (
          <polygon
            key={ratio}
            points={pts}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth={ratio === 1 ? "2" : "1"}
            strokeDasharray={ratio === 1 ? undefined : "3 3"}
          />
        );
      })}

      {CODES.map((code, i) => {
        const outer = polarToCartesian(cx, cy, maxR, i * 60);
        const labelPos = polarToCartesian(cx, cy, maxR + 25, i * 60);
        return (
          <g key={code}>
            <line
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="var(--border-subtle)"
              strokeWidth="1.2"
            />
            <text
              x={labelPos.x}
              y={labelPos.y + 4}
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="12"
              fontWeight="800"
              fontFamily="var(--font-sans)"
            >
              {RIASEC_LABELS[code].short} ({scores[code]}%)
            </text>
          </g>
        );
      })}

      <polygon
        points={polygonPoints}
        fill="var(--core-teal)"
        fillOpacity="0.28"
        stroke="var(--core-teal)"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {dataPoints.map((pt, idx) => (
        <circle
          key={CODES[idx]}
          cx={pt.x}
          cy={pt.y}
          r="5"
          fill="var(--core-rust)"
          stroke="var(--bg-surface)"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
