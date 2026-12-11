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

/** Small section label: an Andela-style chip (short uppercase text on a tinted tag). */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  if (!children) return null;
  return <span className={cn("label-chip", className)}>{children}</span>;
}

/** Big section heading in the serif face. */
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
        "font-serif text-[clamp(34px,4.4vw,54px)] leading-[1.12] font-normal tracking-[-0.015em] text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * Section opening, Andela style: label chip, serif title, short muted line.
 * Centred by default; `aside` goes under the text (a link or a button).
 */
export function SectionHead({
  eyebrow,
  title,
  text,
  id,
  aside,
  align = "center",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  id?: string;
  aside?: ReactNode;
  align?: "center" | "start";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "reveal flex flex-col gap-4",
        center
          ? "mx-auto max-w-[760px] items-center text-center"
          : "max-w-[720px]",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <SectionTitle>
        <span id={id}>{title}</span>
      </SectionTitle>
      {text ? (
        <p className="text-[17px] leading-relaxed text-muted">{text}</p>
      ) : null}
      {aside ? (
        <div className="mt-1 flex flex-wrap items-center justify-center gap-4">
          {aside}
        </div>
      ) : null}
    </div>
  );
}

/** Text link with the small orange arrow chip after it. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 font-medium text-accent-heading hover:underline",
        className,
      )}
    >
      {children}
      <ChevronChip />
    </a>
  );
}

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

/** Row of short points with orange check marks (hero, cards). */
export function CheckList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul
      className={cn(
        "flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-medium",
        className,
      )}
    >
      {items.map((text, i) => (
        <li key={i} className="flex items-center gap-2">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m3 8.5 3 3 7-7" />
          </svg>
          {text}
        </li>
      ))}
    </ul>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium transition-[transform,box-shadow,background-color,filter] duration-150 hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

export const buttonStyles = {
  /** Orange CTA. Always black text: white on orange fails contrast. */
  primary: cn(buttonBase, "bg-accent text-ink hover:brightness-105"),
  outlineLight: cn(
    buttonBase,
    "border-[1.5px] border-white/70 text-white hover:bg-white/10",
  ),
  ghost: cn(
    buttonBase,
    "border-[1.5px] border-input-line text-text hover:bg-track",
  ),
  sizeLg: "min-h-[50px] px-6 text-[16px]",
  sizeMd: "min-h-[46px] px-5 text-[15px]",
  sizeSm: "min-h-[40px] px-4 text-[14px]",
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
