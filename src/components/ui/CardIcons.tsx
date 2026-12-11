/**
 * Card icons with their own hover motion (CSS under "Card icons" in globals.css).
 * Each animation acts out what the icon means, triggered by the card's `group` hover.
 * Strokes use pathLength=1 so they can also draw in on scroll (.icon-draw).
 */

type Props = { size?: number; color?: string; className?: string };

function Frame({
  size = 36,
  color = "currentColor",
  className,
  children,
}: Props & { children: React.ReactNode }) {
  return (
    <svg
      className={`icon-draw overflow-visible ${className ?? ""}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** Mortarboard: the cap tips, the tassel swings. */
export function EducationIcon(p: Props) {
  return (
    <Frame {...p}>
      <g className="fx-cap">
        <path pathLength={1} d="M2 8l10-5 10 5-10 5z" />
        <path className="fx-tassel" pathLength={1} d="M19.5 9.3v4.2" />
      </g>
      <path pathLength={1} d="M6 10v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </Frame>
  );
}

/** Briefcase: the lid lifts as if it is being opened. */
export function PreparationIcon(p: Props) {
  return (
    <Frame {...p}>
      <path
        className="fx-handle"
        pathLength={1}
        d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
      />
      <rect pathLength={1} x="3" y="7" width="18" height="13" rx="2" />
      <path className="fx-lid" pathLength={1} d="M3 13h18" />
    </Frame>
  );
}

/** Network: a signal runs along the link and lights each node in turn. */
export function AccessIcon(p: Props) {
  return (
    <Frame {...p}>
      <path pathLength={1} d="M7 15.5l3.5-2.5M13.8 10.8 17 8.5" />
      <path
        className="fx-signal"
        pathLength={1}
        d="M7 15.5l3.5-2.5M13.8 10.8 17 8.5"
      />
      <circle className="fx-node" cx="5" cy="17" r="2.5" />
      <circle className="fx-node [--d:0.12s]" cx="12" cy="12" r="2" />
      <circle className="fx-node [--d:0.24s]" cx="19" cy="7" r="2.5" />
    </Frame>
  );
}

/** Build: three blocks; on hover the top block drops into place. */
export function BuildIcon(p: Props) {
  return (
    <Frame {...p}>
      <rect pathLength={1} x="3" y="14" width="8" height="7" rx="1.2" />
      <rect pathLength={1} x="13" y="14" width="8" height="7" rx="1.2" />
      <rect
        className="fx-block"
        pathLength={1}
        x="8"
        y="4"
        width="8"
        height="7"
        rx="1.2"
      />
    </Frame>
  );
}

/** Rocket: lifts off with the pixel flame from the Launchpad mark. */
export function RocketIcon(p: Props) {
  return (
    <Frame {...p}>
      <g className="fx-rocket">
        <path
          pathLength={1}
          d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"
        />
        <path
          pathLength={1}
          d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"
        />
        <g className="fx-flame" stroke="none" shapeRendering="crispEdges">
          <rect
            x="4.5"
            y="15.5"
            width="2.2"
            height="2.2"
            fill="var(--accent)"
          />
          <rect x="3" y="17.7" width="2.2" height="2.2" fill="var(--accent)" />
          <rect
            x="1.6"
            y="19.9"
            width="2.2"
            height="2.2"
            fill="var(--emphasis)"
          />
        </g>
      </g>
    </Frame>
  );
}
