/**
 * Placeholder Martians mark: a planet with an orbiting node. Swap for the
 * chosen logo (see the logo canvas) when the owner picks one; every page
 * and the admin pick it up from here.
 */
export function Logo({
  name = "Martians",
  size = 32,
  className,
}: {
  name?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="#ffffff" stroke="rgba(11,13,18,0.14)" />
        <circle cx="14" cy="17" r="7" fill="var(--primary)" />
        <ellipse
          cx="15"
          cy="16.5"
          rx="12"
          ry="4"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.6"
          transform="rotate(-20 15 16.5)"
        />
        <circle cx="24.5" cy="9.5" r="2.6" fill="var(--accent)" />
      </svg>
      <span className="font-display text-lg leading-[1.1] font-bold tracking-[-0.01em] sm:text-xl">{name}</span>
    </span>
  );
}
