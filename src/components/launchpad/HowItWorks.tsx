import type { SectionData } from "@/lib/content/sections";
import {
  ArrowLink,
  Container,
  SectionHead,
  cn,
} from "@/components/ui/primitives";
import { JourneyBot } from "@/components/ui/JourneyBot";

// Each stage moves one step from blue (learn) to orange (earn),
// and the robot powers up: standing, igniting, lifting off, flying.
// Blue while learning, Mars Orange (#FF5A1F, the logo flame) from preparation to lift-off.
const ringStyles = [
  "border-primary",
  "border-primary",
  "border-accent",
  "border-accent",
];

export function HowItWorks({ s }: { s: SectionData<"launchpad.how"> }) {
  if (!s.visible) return null;
  const journey = s.steps
    .map((step, i) => ({ ...step, stage: (i + 1) as 1 | 2 | 3 | 4 }))
    .filter((step) => step.visible);
  return (
    <section id="how" aria-labelledby="how-title">
      <Container className="flex flex-col gap-14 py-24">
        <SectionHead
          eyebrow={s.eyebrow}
          title={s.title}
          text={s.subtitle}
          id="how-title"
          aside={
            s.linkLabel ? (
              <ArrowLink href="#apply">
                {s.linkLabel.replace(/\s*→\s*$/, "")}
              </ArrowLink>
            ) : undefined
          }
        />

        <div className="relative">
          {/* Journey line fills blue → orange as it scrolls into view */}
          <div
            className="absolute top-[46px] right-12 left-12 hidden h-1 overflow-hidden rounded-full bg-track md:block"
            aria-hidden="true"
          >
            <div className="journey-fill size-full rounded-full bg-[linear-gradient(90deg,var(--primary)_0_50%,var(--accent)_50%_100%)]" />
          </div>
          <ol className="relative flex flex-wrap gap-8">
            {journey.map((stage) => (
              <li
                key={stage.stage}
                className="reveal flex flex-[1_1_220px] flex-col gap-4"
              >
                <span
                  className={cn(
                    "flex size-24 items-center justify-center rounded-full border-[3px] bg-surface shadow-[0_0_0_8px_var(--bg)]",
                    ringStyles[stage.stage - 1],
                  )}
                  aria-hidden="true"
                >
                  <JourneyBot stage={stage.stage} size={64} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
                  <span className="sr-only">Stage {stage.stage}: </span>
                  {stage.title}
                </h3>
                <p className="leading-relaxed text-muted">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
