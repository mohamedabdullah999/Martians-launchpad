import { shown, type SectionData } from "@/lib/content/sections";
import { Container, SectionHead, cn } from "@/components/ui/primitives";
import { JourneyBot } from "@/components/ui/JourneyBot";

export function Internships({
  s,
}: {
  s: SectionData<"launchpad.internships">;
}) {
  if (!s.visible) return null;
  const internshipSteps = s.steps
    .map((step, i) => ({ ...step, stage: (i + 1) as 1 | 2 | 3 | 4 }))
    .filter((step) => step.visible);
  const readiness = shown(s.checklist);
  return (
    <section id="internships" aria-labelledby="internships-title">
      <Container className="flex flex-col gap-14 py-24">
        <SectionHead
          eyebrow={s.eyebrow}
          id="internships-title"
          title={
            <>
              {s.title}{" "}
              <span className="text-accent-heading">{s.highlight}</span>
            </>
          }
          text={s.text}
        />
        <div className="card-in grid gap-6 rounded-[20px] border border-line bg-[var(--card-glass)] p-4 backdrop-blur-sm md:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="flex min-w-0 flex-col justify-center gap-7 p-3 md:p-6">
            <ol className="flex flex-col gap-4.5">
              {internshipSteps.map((step, i) => {
                const last = i === internshipSteps.length - 1;
                return (
                  <li key={step.stage} className="flex gap-4">
                    <span
                      className={cn(
                        "relative flex size-12 shrink-0 items-center justify-center rounded-2xl",
                        last ? "bg-accent-soft" : "bg-chip",
                      )}
                      aria-hidden="true"
                    >
                      <JourneyBot stage={step.stage} size={38} />
                    </span>
                    <div className="pt-0.5">
                      <p className="text-[17px] font-semibold">{step.title}</p>
                      <p className="text-[15px] leading-normal text-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            {s.showNote && (
              <p className="flex items-start gap-3 rounded-[14px] border border-line bg-[var(--label-bg)] px-4.5 py-4 text-sm leading-relaxed">
                <svg
                  className="mt-px shrink-0"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16.5v.5" />
                </svg>
                <span>
                  {s.noteTitle && <strong>{s.noteTitle}</strong>} {s.noteText}
                </span>
              </p>
            )}
          </div>

          {/* Illustrative readiness card, shown as a window on the art panel */}
          {s.showCard && (
            <div className="panel-art flex items-center justify-center rounded-[16px] p-6 sm:p-10">
              <div
                className="flex w-full max-w-[400px] flex-col gap-5.5 rounded-xl border border-white/10 bg-[#0f1116]/90 p-7 text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur"
                aria-label="Example of a candidate readiness card"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-white/60">
                    {s.cardLabel}
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-ink">
                    {s.cardBadge}
                  </span>
                </div>
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex size-13 items-center justify-center rounded-full bg-avatar font-display text-xl font-bold"
                    aria-hidden="true"
                  >
                    {s.profileName.trim().charAt(0).toUpperCase() || "S"}
                  </span>
                  <div>
                    <p className="text-[17px] font-semibold">{s.profileName}</p>
                    <p className="text-sm opacity-80">{s.profileSub}</p>
                  </div>
                </div>
                <dl className="flex flex-col gap-3 text-[15px]">
                  {readiness.map((r) => (
                    <div key={r.label} className="flex justify-between gap-4">
                      <dt>{r.label}</dt>
                      <dd className="font-semibold text-readiness-check">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div
                  className="h-2 overflow-hidden rounded-full bg-white/15"
                  aria-hidden="true"
                >
                  <div
                    className="journey-fill size-full"
                    style={{ background: "var(--readiness-fill)" }}
                  />
                </div>
                <p className="text-[13px] opacity-85">{s.cardNext}</p>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
