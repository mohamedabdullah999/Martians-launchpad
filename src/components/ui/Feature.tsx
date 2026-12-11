import type { ReactNode } from "react";
import { ArrowLink, CheckList, Eyebrow, cn } from "./primitives";

/**
 * Art panel: deep-space card with a hatched corner and a pixel-dot corner
 * (the Andela "visual" panel, in Martians colours). Put a logo, an icon tile
 * or a small real-content card inside.
 */
export function ArtPanel({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "panel-art flex min-h-[260px] items-center justify-center rounded-[16px] p-8 text-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A plain white-on-glass "window" card shown inside an art panel. */
export function ArtWindow({
  title,
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full max-w-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#0f1116]/90 text-left text-[#f3f5f9] shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur",
        className,
      )}
    >
      {title && (
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5 text-[13px] text-white/60">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2">{title}</span>
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

/**
 * Split feature card, Andela style: text on the left (label chip, title,
 * line, checks, arrow link), art panel on the right.
 */
export function FeatureCard({
  tag,
  title,
  text,
  points = [],
  link,
  art,
  className,
  flip = false,
  titleAs: Title = "h3",
}: {
  tag?: string;
  title: string;
  text?: string;
  points?: string[];
  link?: { href: string; label: string };
  art: ReactNode;
  className?: string;
  /** Picture on the left on wide screens (alternate cards in a list). */
  flip?: boolean;
  titleAs?: "h2" | "h3";
}) {
  return (
    <article
      className={cn(
        "card-in grid gap-6 rounded-[20px] border border-line bg-[var(--card-glass)] p-4 backdrop-blur-sm md:p-5",
        flip
          ? "md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:[&>*:first-child]:order-2 [&_.panel-art]:[--flip:-1]"
          : "md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]",
        className,
      )}
    >
      <div className="flex flex-col justify-center gap-4 p-3 md:p-6">
        {tag && (
          <span>
            <Eyebrow>{tag}</Eyebrow>
          </span>
        )}
        <Title className="text-[clamp(24px,2.4vw,32px)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance">
          {title}
        </Title>
        {text && <p className="leading-relaxed text-muted">{text}</p>}
        <CheckList items={points} className="flex-col gap-y-2 text-muted" />
        {link && (
          <ArrowLink href={link.href} className="mt-2">
            {link.label}
          </ArrowLink>
        )}
      </div>
      {art}
    </article>
  );
}
