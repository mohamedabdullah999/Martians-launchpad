import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import {
  ArrowIcon,
  buttonStyles,
  cn,
  Container,
} from "@/components/ui/primitives";
import { JourneyBot } from "@/components/ui/JourneyBot";
import { shown, type SectionData } from "@/lib/content/sections";

// The robot powers up step by step: standing, igniting, lifting off, flying.
const pathLook = [
  { state: "done", line: "bg-primary" },
  { state: "done", line: "bg-accent" },
  { state: "current", line: "bg-line" },
  { state: "upcoming", line: "" },
] as const;

export function Hero({ s }: { s: SectionData<"launchpad.hero"> }) {
  if (!s.visible) return null;
  const pillars = shown(s.pillars);
  const pathSteps = s.path
    .map((p, i) => ({ ...p, ...pathLook[i], stage: (i + 1) as 1 | 2 | 3 | 4 }))
    .filter((p) => p.visible);
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-hero text-white"
    >
      <NetworkCanvas />
      <Container className="relative flex flex-wrap items-center gap-14 pt-[168px] pb-28">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          {s.showBadge && (
            <span className="hero-fade inline-flex items-center gap-2.5 self-start rounded-full border border-badge-line bg-badge px-3.5 py-2 text-sm font-medium">
              <span
                className="size-2 rounded-full bg-emphasis shadow-[0_0_0_4px_rgba(200, 35, 58,0.25)]"
                aria-hidden="true"
              />
              {s.badge}
            </span>
          )}

          <h1 className="font-display text-[clamp(48px,7.4vw,104px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
            <span className="hero-learn block font-medium">
              {s.line1}{" "}
              <span className="font-extrabold text-[var(--learn-word)]">
                {s.word1}
              </span>
            </span>
            <span className="flex flex-wrap items-center gap-[0.18em]">
              <span
                className="hero-line inline-block h-[0.09em] w-[1.4em] rounded-full bg-[linear-gradient(90deg,var(--learn-word)_0_50%,var(--accent)_50%_100%)]"
                aria-hidden="true"
              />
              <span className="hero-earn">
                {s.line2} <span className="text-accent">{s.word2}</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade max-w-[560px] text-[19px] leading-relaxed text-white/95">
            {s.text}
          </p>

          <div className="hero-fade flex flex-wrap gap-3.5">
            <a
              href="#apply"
              className={cn(
                buttonStyles.primary,
                buttonStyles.sizeLg,
                "font-bold",
              )}
            >
              {s.primaryCta}
              <ArrowIcon />
            </a>
            <a
              href="#internships"
              className={cn(buttonStyles.outlineLight, buttonStyles.sizeLg)}
            >
              {s.secondaryCta}
            </a>
          </div>

          {pillars.length > 0 && (
            <ul className="hero-fade flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-3 text-[15px] font-medium">
              {pillars.map((p, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {p.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Illustrative journey card */}
        {s.showCard && (
          <div className="float-slow hidden max-w-[380px] flex-[1_1_320px] md:block">
            <div className="hero-fade card-glow flex flex-col gap-5 rounded-3xl border border-line bg-path p-7 text-text shadow-[0_30px_60px_rgba(0,0,0,0.3)] backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
                  {s.cardLabel}
                </span>
                <span className="rounded-full bg-chip px-2.5 py-1 text-xs font-semibold text-chip-text">
                  {s.cardChip}
                </span>
              </div>
              <ol className="flex flex-col">
                {pathSteps.map((step, i) => (
                  <li key={step.stage} className="flex items-start gap-3.5">
                    <span
                      className="flex w-12 shrink-0 flex-col items-center"
                      aria-hidden="true"
                    >
                      <span
                        className={cn(
                          "flex size-12 items-center justify-center rounded-2xl",
                          step.state === "current"
                            ? "bg-accent-soft ring-2 ring-accent/60"
                            : "bg-chip",
                        )}
                      >
                        <JourneyBot
                          stage={step.stage}
                          size={40}
                          state={step.state}
                        />
                      </span>
                      {i < pathSteps.length - 1 && step.line && (
                        <span className={cn("h-4 w-0.5", step.line)} />
                      )}
                    </span>
                    <span className="pt-1.5">
                      <span className="block text-[15px] font-semibold">
                        {step.title}
                      </span>
                      <span className="block text-[13px] text-muted">
                        {step.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="border-t border-line pt-3.5 text-xs text-muted">
                {s.cardNote}
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
