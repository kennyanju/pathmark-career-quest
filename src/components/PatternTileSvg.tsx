import { useId } from "react";
import type { PatternCellSpec, PatternShape } from "../types/assessment";

interface PatternTileSvgProps {
  spec: PatternCellSpec;
  size?: number;
  label?: string;
}

function renderSingleShape(
  shape: PatternShape,
  fillAttr: string,
  strokeAttr: string,
  rotation: number,
) {
  const transform = rotation !== 0 ? `rotate(${rotation} 50 50)` : undefined;

  switch (shape) {
    case "circle":
      return (
        <circle
          cx="50"
          cy="50"
          r="30"
          fill={fillAttr}
          stroke={strokeAttr}
          strokeWidth="6"
        />
      );
    case "square":
      return (
        <rect
          x="22"
          y="22"
          width="56"
          height="56"
          rx="4"
          fill={fillAttr}
          stroke={strokeAttr}
          strokeWidth="6"
          transform={transform}
        />
      );
    case "triangle":
      return (
        <polygon
          points="50,18 82,78 18,78"
          fill={fillAttr}
          stroke={strokeAttr}
          strokeWidth="6"
          strokeLinejoin="round"
          transform={transform}
        />
      );
    case "diamond":
      return (
        <polygon
          points="50,16 84,50 50,84 16,50"
          fill={fillAttr}
          stroke={strokeAttr}
          strokeWidth="6"
          strokeLinejoin="round"
          transform={transform}
        />
      );
    case "hex":
      return (
        <polygon
          points="50,16 80,33 80,67 50,84 20,67 20,33"
          fill={fillAttr}
          stroke={strokeAttr}
          strokeWidth="6"
          strokeLinejoin="round"
          transform={transform}
        />
      );
  }
}

const POSITIONS_BY_COUNT: Record<1 | 2 | 3 | 4, Array<[number, number, number]>> = {
  1: [[50, 50, 0.72]],
  2: [
    [32, 50, 0.42],
    [68, 50, 0.42],
  ],
  3: [
    [50, 29, 0.36],
    [30, 68, 0.36],
    [70, 68, 0.36],
  ],
  4: [
    [31, 31, 0.34],
    [69, 31, 0.34],
    [31, 69, 0.34],
    [69, 69, 0.34],
  ],
};

export function PatternTileSvg({ spec, size = 72, label }: PatternTileSvgProps) {
  const patternId = useId();
  const color = spec.accent ? "var(--core-rust)" : "var(--text-primary)";

  let fillAttr = "none";
  if (spec.fill === "solid") {
    fillAttr = color;
  } else if (spec.fill === "striped") {
    fillAttr = `url(#${patternId})`;
  }

  const placements = POSITIONS_BY_COUNT[spec.count];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <pattern
          id={patternId}
          width="10"
          height="10"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke={color} strokeWidth="4" />
        </pattern>
      </defs>
      {placements.map(([cx, cy, scale], idx) => (
        <g
          key={idx}
          transform={`translate(${cx - 50 * scale}, ${cy - 50 * scale}) scale(${scale})`}
        >
          {renderSingleShape(spec.shape, fillAttr, color, spec.rotation)}
        </g>
      ))}
    </svg>
  );
}
