import type { ComponentPropsWithoutRef, ReactNode } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-6", className)}
      {...props}
    />
  );
}

/** Pixel marker borrowed from the Launchpad mark: two antenna lights on a head. */
export function PixelMark({ className }: { className?: string }) {
  return (
    <svg
      className={cn("shrink-0", className)}
      width="14"
      height="12"
      viewBox="0 0 7 6"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="0" y="0" width="2" height="2" fill="var(--accent)" />
      <rect x="5" y="0" width="2" height="2" fill="var(--accent)" />
      <rect x="0" y="2" width="7" height="4" fill="currentColor" />
    </svg>
  );
}

/** Small section label: pixel marker + plain text (no shouty mono caps). */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  if (!children) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[15px] font-semibold text-primary-text",
        className,
      )}
    >
      <PixelMark />
      {children}
    </span>
  );
}

export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag
      className={cn(
        "font-serif text-[clamp(34px,4.2vw,56px)] leading-[1.1] font-normal tracking-[-0.015em] text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-[transform,box-shadow,background-color] duration-150 hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

export const buttonStyles = {
  /** Orange CTA. Always black text: white on orange fails contrast. */
  primary: cn(
    buttonBase,
    "bg-accent text-ink shadow-[0_0_0_2px_rgba(11,13,18,0.14),0_10px_24px_rgba(11,13,18,0.18)] hover:shadow-[0_0_0_2px_rgba(11,13,18,0.14),0_14px_28px_rgba(11,13,18,0.24)]",
  ),
  outlineLight: cn(
    buttonBase,
    "border-[1.5px] border-white/70 text-white hover:bg-white/10",
  ),
  ghost: cn(
    buttonBase,
    "border-[1.5px] border-input-line text-text hover:bg-track",
  ),
  sizeLg: "min-h-[52px] px-7 text-[17px]",
  sizeMd: "min-h-[48px] px-6 text-base",
  sizeSm: "min-h-[44px] px-5 text-[15px]",
};

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Small square orange arrow chip (used by the header and its menus). */
export function ChevronChip() {
  return (
    <span className="arrow-chip" aria-hidden="true">
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 2 6.5 5l-3 3" />
      </svg>
    </span>
  );
}
