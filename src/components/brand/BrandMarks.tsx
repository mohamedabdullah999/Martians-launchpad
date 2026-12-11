import { useId } from "react";

/**
 * Animated brand marks (chosen by the owner 2026-12-10).
 * - MartiansMark: "Mission Bot", the robot astronaut with a planet ring.
 * - LaunchpadMark: "Pixel Head M" lifting off, with a live pixel flame.
 * Motion is plain CSS (see "Brand marks" in globals.css) and stops with
 * prefers-reduced-motion. Colours are the fixed brand colours, except the
 * blue parts, which read `--mark-blue` / `--mark-shade`: on a blue surface
 * (light-theme heroes and footers) they switch to white so the mark stays
 * visible (the reversed logo). Orange, red and the ink visor never change.
 */

const C = {
  blue: "var(--mark-blue, #2A2FBF)",
  shade: "var(--mark-shade, #20238F)",
  ink: "#0B0D12",
  orange: "#FF5A1F",
  red: "#C8233A",
};

export function MartiansMark({
  size = 32,
  animated = true,
  className,
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  const clip = `mb-ring-${useId().replace(/:/g, "")}`;
  const a = (name: string) => (animated ? name : undefined);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      overflow="visible"
    >
      <defs>
        <clipPath id={clip}>
          <rect x="-20" y="72" width="160" height="60" />
        </clipPath>
      </defs>
      {/* back half of the ring */}
      <g transform="rotate(-16 60 72)">
        <ellipse
          className={a("mb-ring")}
          cx="60"
          cy="72"
          rx="56"
          ry="15"
          fill="none"
          stroke={C.orange}
          strokeWidth="4.5"
        />
      </g>
      <g className={a("mb-float")}>
        <line
          x1="60"
          y1="30"
          x2="60"
          y2="15"
          style={{ stroke: C.blue }}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle
          className={a("mb-antenna")}
          cx="60"
          cy="11"
          r="6.5"
          fill={C.orange}
        />
        <rect
          x="16"
          y="56"
          width="10"
          height="22"
          rx="5"
          style={{ fill: C.shade }}
        />
        <rect
          x="94"
          y="56"
          width="10"
          height="22"
          rx="5"
          style={{ fill: C.shade }}
        />
        <rect
          x="23"
          y="28"
          width="74"
          height="72"
          rx="32"
          style={{ fill: C.blue }}
        />
        <rect x="32" y="44" width="56" height="32" rx="16" fill={C.ink} />
        <g className={a("mb-eyes")}>
          <circle cx="48.5" cy="60" r="5.5" fill="#fff" />
          <circle cx="71.5" cy="60" r="5.5" fill="#fff" />
        </g>
        <circle
          className={a("mb-glint")}
          cx="80"
          cy="50"
          r="1.8"
          fill={C.orange}
        />
      </g>
      {/* front half of the ring, drawn over the body */}
      <g transform="rotate(-16 60 72)" clipPath={`url(#${clip})`}>
        <ellipse
          className={a("mb-ring")}
          cx="60"
          cy="72"
          rx="56"
          ry="15"
          fill="none"
          stroke={C.orange}
          strokeWidth="4.5"
        />
      </g>
    </svg>
  );
}

/* 12 × 15 pixel grid. B blue · K visor · O orange · R red · . empty */
const head = [
  ".OO......OO.",
  ".BB......BB.",
  "BBBB....BBBB",
  "BBBBB..BBBBB",
  "BBBBBBBBBBBB",
  "BKKKKKKKKKKB",
  "BKKOKKKKOKKB",
  "BKOKOKKOKOKB",
  "BKKKKKKKKKKB",
  "BBBBBBBBBBBB",
  ".BBBBBBBBBB.",
];
/* Two flame frames, swapped in a loop so the fire flickers like 8-bit animation. */
const flameA = ["...OOOOOO...", "....ROOR....", ".....RR.....", "............"];
const flameB = ["....OOOOO...", "...ROOOOR...", "....ROR.....", ".....R......"];
const fill: Record<string, string> = {
  B: C.blue,
  K: C.ink,
  O: C.orange,
  R: C.red,
};

function Pixels({
  rows,
  top,
  only,
  skip,
}: {
  rows: string[];
  top: number;
  only?: (r: number, c: number, ch: string) => boolean;
  skip?: (r: number, c: number, ch: string) => boolean;
}) {
  const out: React.ReactNode[] = [];
  rows.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch === "." || (only && !only(r, c, ch)) || (skip && skip(r, c, ch)))
        return;
      out.push(
        <rect
          key={`${r}-${c}`}
          x={c}
          y={top + r}
          width="1.02"
          height="1.02"
          style={{ fill: fill[ch] }}
        />,
      );
    }),
  );
  return <>{out}</>;
}

const isEye = (r: number, _c: number, ch: string) =>
  ch === "O" && (r === 6 || r === 7);
const isAntennaLight = (r: number) => r === 0;

export function LaunchpadMark({
  size = 32,
  animated = true,
  className,
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  const a = (name: string) => (animated ? name : undefined);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="-1.5 0 15 15"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <g className={a("lp-lift")}>
        <Pixels
          rows={head}
          top={0}
          skip={(r, c, ch) => isEye(r, c, ch) || isAntennaLight(r)}
        />
        <g className={a("lp-antenna")}>
          <Pixels rows={head} top={0} only={(r) => isAntennaLight(r)} />
        </g>
        <g className={a("lp-eyes")}>
          <Pixels rows={head} top={0} only={isEye} />
        </g>
        <g className={a("lp-flame-a")}>
          <Pixels rows={flameA} top={11} />
        </g>
        {animated && (
          <g className="lp-flame-b">
            <Pixels rows={flameB} top={11} />
          </g>
        )}
      </g>
    </svg>
  );
}
