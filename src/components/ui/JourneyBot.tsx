/**
 * The Martian robot at each stage of the journey:
 *   1 standing on the ground → 2 engine igniting → 3 lifting off → 4 flying.
 * Colours come from the theme tokens, so it follows light/dark and any
 * palette change. Animations are CSS-only and switch off for reduced motion.
 */

type Stage = 1 | 2 | 3 | 4;

type Props = {
  stage: Stage;
  size?: number;
  /** "upcoming" fades the robot; "current" adds a glow. */
  state?: "done" | "current" | "upcoming";
  className?: string;
};

function Head({ happy }: { happy: boolean }) {
  return (
    <>
      <line
        x1="32"
        y1="18"
        x2="32"
        y2="11"
        stroke="var(--bot)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle
        className="bot-antenna"
        cx="32"
        cy="9"
        r="3.2"
        fill="var(--accent)"
      />
      <rect
        x="12"
        y="27"
        width="5"
        height="10"
        rx="2.5"
        fill="var(--bot)"
        opacity="0.75"
      />
      <rect
        x="47"
        y="27"
        width="5"
        height="10"
        rx="2.5"
        fill="var(--bot)"
        opacity="0.75"
      />
      <rect x="16" y="18" width="32" height="28" rx="13" fill="var(--bot)" />
      <rect x="21" y="25" width="22" height="12" rx="6" fill="var(--ink)" />
      {happy ? (
        <>
          <path
            d="M25 32.5 q2.5 -3.4 5 0"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M34 32.5 q2.5 -3.4 5 0"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      ) : (
        <g className="bot-blink">
          <circle cx="27.5" cy="31" r="2.2" fill="#fff" />
          <circle cx="36.5" cy="31" r="2.2" fill="#fff" />
        </g>
      )}
    </>
  );
}

function Flame({ length, y }: { length: number; y: number }) {
  return (
    <g className="bot-flame" style={{ transformOrigin: `32px ${y}px` }}>
      <path
        d={`M24 ${y} H40 C40 ${y + length * 0.45} 36 ${y + length * 0.75} 32 ${y + length} C28 ${y + length * 0.75} 24 ${y + length * 0.45} 24 ${y}Z`}
        fill="var(--emphasis)"
      />
      <path
        d={`M27.5 ${y} H36.5 C36.5 ${y + length * 0.35} 34.5 ${y + length * 0.55} 32 ${y + length * 0.72} C29.5 ${y + length * 0.55} 27.5 ${y + length * 0.35} 27.5 ${y}Z`}
        fill="var(--accent)"
      />
    </g>
  );
}

export function JourneyBot({
  stage,
  size = 48,
  state = "done",
  className,
}: Props) {
  const label = [
    "Robot standing on the ground",
    "Robot igniting its engine",
    "Robot lifting off",
    "Robot flying",
  ][stage - 1];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={label}
      className={className}
      style={{
        opacity: state === "upcoming" ? 0.55 : 1,
        filter:
          state === "current"
            ? "drop-shadow(0 0 8px rgba(255, 90, 31, 0.45))"
            : undefined,
        overflow: "visible",
      }}
    >
      {stage === 1 && (
        <>
          <line
            x1="12"
            y1="56"
            x2="52"
            y2="56"
            stroke="var(--line-strong)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="23"
            y="44"
            width="6"
            height="11"
            rx="2.5"
            fill="var(--bot)"
          />
          <rect
            x="35"
            y="44"
            width="6"
            height="11"
            rx="2.5"
            fill="var(--bot)"
          />
          <g className="bot-idle">
            <Head happy={false} />
          </g>
        </>
      )}

      {stage === 2 && (
        <>
          <line
            x1="12"
            y1="58"
            x2="52"
            y2="58"
            stroke="var(--line-strong)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <Flame length={9} y={46} />
          <circle
            className="bot-spark"
            cx="20"
            cy="54"
            r="1.4"
            fill="var(--accent)"
          />
          <circle
            className="bot-spark bot-spark-2"
            cx="45"
            cy="52"
            r="1.2"
            fill="var(--accent)"
          />
          <g className="bot-rumble">
            <Head happy={false} />
          </g>
        </>
      )}

      {stage === 3 && (
        <>
          <line
            x1="16"
            y1="62"
            x2="48"
            y2="62"
            stroke="var(--line-strong)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.5"
          />
          <g className="bot-hover">
            <g transform="translate(0 -6)">
              <Flame length={16} y={46} />
              <Head happy />
            </g>
          </g>
        </>
      )}

      {stage === 4 && (
        <>
          <g fill="var(--accent)">
            <path
              className="bot-star"
              d="M52 6 l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2z"
            />
            <circle className="bot-star bot-star-2" cx="10" cy="14" r="1.3" />
            <circle className="bot-star" cx="58" cy="30" r="1" />
          </g>
          <g className="bot-fly">
            <g transform="translate(4 -6) rotate(18 32 32)">
              <line
                x1="18"
                y1="50"
                x2="16"
                y2="60"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.55"
              />
              <line
                x1="46"
                y1="50"
                x2="48"
                y2="60"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.55"
              />
              <Flame length={22} y={46} />
              <Head happy />
            </g>
          </g>
        </>
      )}
    </svg>
  );
}
