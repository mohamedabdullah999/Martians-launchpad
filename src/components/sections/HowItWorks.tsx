import { journey } from "@/content/site";
import { Container, Eyebrow, SectionTitle, cn } from "@/components/ui/primitives";

// Each stage moves one step from blue (learn) to orange (earn).
const stageStyles = [
  "bg-primary text-white",
  "bg-journey-1 text-white",
  "bg-journey-2 text-ink",
  "bg-accent text-ink",
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title">
      <Container className="flex flex-col gap-14 py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-3.5">
            <Eyebrow>How it works</Eyebrow>
            <SectionTitle>
              <span id="how-title">One path. Four stages.</span>
              <br />
              From your first lesson to a real opportunity.
            </SectionTitle>
          </div>
          <a href="#apply" className="font-semibold text-primary-text hover:underline">
            See if you qualify →
          </a>
        </div>

        <div className="relative">
          {/* Journey line fills blue → orange as it scrolls into view */}
          <div className="absolute top-[26px] right-7 left-7 hidden h-1 overflow-hidden rounded-full bg-track md:block" aria-hidden="true">
            <div className="journey-fill size-full rounded-full bg-linear-to-r from-primary to-accent" />
          </div>
          <ol className="relative flex flex-wrap gap-8">
            {journey.map((stage, i) => (
              <li key={stage.title} className="reveal flex flex-[1_1_220px] flex-col gap-4">
                <span
                  className={cn(
                    "flex size-14 items-center justify-center rounded-full font-mono font-medium shadow-[0_0_0_8px_var(--bg)]",
                    stageStyles[i],
                  )}
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl font-bold">
                  <span className="sr-only">Stage {i + 1}: </span>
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
