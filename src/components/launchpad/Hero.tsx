import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import {
  ArrowIcon,
  buttonStyles,
  cn,
  Container,
} from "@/components/ui/primitives";
import { JourneyBot } from "@/components/ui/JourneyBot";

const pillars = [
  "Learn practical skills",
  "Get job-ready",
  "Intern on real projects",
];

// The robot powers up step by step: standing, igniting, lifting off, flying.
const pathSteps = [
  {
    title: "Learn",
    note: "Program completed",
    state: "done",
    line: "bg-primary",
  },
  {
    title: "Build Skills",
    note: "3 portfolio projects",
    state: "done",
    line: "bg-linear-to-b from-primary to-accent",
  },
  {
    title: "Get Prepared",
    note: "Mock interview this week",
    state: "current",
    line: "bg-line",
  },
  {
    title: "Internship",
    note: "Real client projects at Martians",
    state: "upcoming",
    line: "",
  },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-hero text-white"
    >
      <NetworkCanvas />
      <Container className="relative flex flex-wrap items-center gap-14 pt-[168px] pb-28">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          <span className="hero-fade inline-flex items-center gap-2.5 self-start rounded-full border border-badge-line bg-badge px-3.5 py-2 text-sm font-medium">
            <span
              className="size-2 rounded-full bg-emphasis shadow-[0_0_0_4px_rgba(200, 35, 58,0.25)]"
              aria-hidden="true"
            />
            Applications open
          </span>

          <h1 className="font-display text-[clamp(48px,7.4vw,104px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
            <span className="hero-learn block font-medium">
              From{" "}
              <span className="font-extrabold text-[var(--learn-word)]">
                Learn
              </span>
            </span>
            <span className="flex flex-wrap items-center gap-[0.18em]">
              <span
                className="hero-line inline-block h-[0.09em] w-[1.4em] rounded-full bg-linear-to-r from-[var(--learn-word)] to-accent"
                aria-hidden="true"
              />
              <span className="hero-earn">
                to <span className="text-accent">Earn</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade max-w-[560px] text-[19px] leading-relaxed text-white/95">
            Technical courses, real career preparation, then an internship inside
            Martians on real client projects. Prove yourself there, and we
            recommend you to large companies.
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
              Start Your Journey
              <ArrowIcon />
            </a>
            <a
              href="#internships"
              className={cn(buttonStyles.outlineLight, buttonStyles.sizeLg)}
            >
              Explore Opportunities
            </a>
          </div>

          <ul className="hero-fade flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-3 text-[15px] font-medium">
            {pillars.map((p, i) => (
              <li key={p} className="flex items-baseline gap-2">
                <span className="font-mono text-xs opacity-75">0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Illustrative journey card */}
        <div className="float-slow hidden max-w-[380px] flex-[1_1_320px] md:block">
          <div className="hero-fade card-glow flex flex-col gap-5 rounded-3xl border border-line bg-path p-7 text-text shadow-[0_30px_60px_rgba(0,0,0,0.3)] backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
                Your path
              </span>
              <span className="rounded-full bg-chip px-2.5 py-1 text-xs font-semibold text-chip-text">
                Step 3 of 4
              </span>
            </div>
            <ol className="flex flex-col">
              {pathSteps.map((s, i) => (
                <li key={s.title} className="flex items-start gap-3.5">
                  <span
                    className="flex w-12 shrink-0 flex-col items-center"
                    aria-hidden="true"
                  >
                    <span
                      className={cn(
                        "flex size-12 items-center justify-center rounded-2xl",
                        s.state === "current"
                          ? "bg-accent-soft ring-2 ring-accent/60"
                          : "bg-chip",
                      )}
                    >
                      <JourneyBot
                        stage={(i + 1) as 1 | 2 | 3 | 4}
                        size={40}
                        state={s.state}
                      />
                    </span>
                    {s.line && <span className={cn("h-4 w-0.5", s.line)} />}
                  </span>
                  <span className="pt-1.5">
                    <span className="block text-[15px] font-semibold">
                      {s.title}
                    </span>
                    <span className="block text-[13px] text-muted">
                      {s.note}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="border-t border-line pt-3.5 text-xs text-muted">
              Illustrative example of a student journey
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
