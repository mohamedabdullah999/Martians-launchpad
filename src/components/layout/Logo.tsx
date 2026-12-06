import { brand } from "@/config/brand";

/** Placeholder mark: two nodes joined by a line (learn → earn). Swap for the real logo later. */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="#ffffff" stroke="rgba(11,13,18,0.14)" />
        <circle cx="10" cy="20" r="3.2" fill="var(--primary)" />
        <circle cx="22" cy="12" r="3.2" fill="var(--accent)" />
        <path d="M12.5 18.2 19.5 13.8" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-lg leading-[1.1] font-bold tracking-[-0.01em] sm:text-xl">{brand.name}</span>
    </span>
  );
}
