import { internshipSteps } from "@/content/launchpad";
import { Container, Eyebrow, SectionTitle, cn } from "@/components/ui/primitives";
import { JourneyBot } from "@/components/ui/JourneyBot";

const readiness = [
  { label: "Program completed", value: "✓" },
  { label: "Portfolio projects", value: "3 / 3" },
  { label: "Mock interview", value: "✓" },
  { label: "CV reviewed", value: "✓" },
];

export function Internships() {
  return (
    <section id="internships" aria-labelledby="internships-title">
      <Container className="flex flex-wrap items-center gap-16 py-28">
        <div className="reveal flex min-w-0 flex-[999_1_480px] flex-col gap-7">
          <Eyebrow>Internship opportunities</Eyebrow>
          <SectionTitle>
            <span id="internships-title">
              Real projects, then <span className="text-accent-heading">real companies</span>
            </span>
          </SectionTitle>
          <p className="max-w-[560px] text-[17px] leading-relaxed text-muted">
            After your program you are evaluated on your work and your CV. Pass, and you intern inside Martians on
            projects for our clients. Do well there, and we recommend you to large companies.
          </p>
          <ol className="flex flex-col gap-4.5">
            {internshipSteps.map((s, i) => {
              const last = i === internshipSteps.length - 1;
              return (
                <li key={s.title} className="flex gap-4">
                  <span
                    className={cn(
                      "relative flex size-12 shrink-0 items-center justify-center rounded-2xl",
                      last ? "bg-accent-soft" : "bg-chip",
                    )}
                    aria-hidden="true"
                  >
                    <JourneyBot stage={(i + 1) as 1 | 2 | 3 | 4} size={38} />
                    <span className="absolute -right-1.5 -bottom-1.5 flex size-5 items-center justify-center rounded-full bg-bg font-mono text-[11px] text-muted ring-1 ring-line">
                      {i + 1}
                    </span>
                  </span>
                  <div className="pt-0.5">
                    <p className="text-[17px] font-semibold">{s.title}</p>
                    <p className="text-[15px] leading-normal text-muted">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="flex items-start gap-3 rounded-[14px] border border-line bg-bg-alt px-4.5 py-4 text-sm leading-relaxed">
            <svg className="mt-px shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16.5v.5" />
            </svg>
            <span>
              <strong>A recommendation you earn:</strong> we only recommend people who proved themselves on real
              work. That is why our recommendation carries weight with companies.
            </span>
          </p>
        </div>

        {/* Illustrative readiness card */}
        <div className="reveal card-glow flex min-w-0 flex-[1_1_380px] flex-col gap-5.5 rounded-[28px] [background:var(--readiness-bg)] p-8 text-white" aria-label="Example of a candidate readiness card">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.08em] uppercase opacity-80">Candidate readiness</span>
            <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-ink">Ready for internship</span>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="flex size-13 items-center justify-center rounded-full bg-avatar font-display text-xl font-bold" aria-hidden="true">
              S
            </span>
            <div>
              <p className="text-[17px] font-semibold">Student profile</p>
              <p className="text-sm opacity-80">Example · Frontend track</p>
            </div>
          </div>
          <dl className="flex flex-col gap-3 text-[15px]">
            {readiness.map((r) => (
              <div key={r.label} className="flex justify-between">
                <dt>{r.label}</dt>
                <dd className="font-semibold text-readiness-check">{r.value}</dd>
              </div>
            ))}
          </dl>
          <div className="h-2 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
            <div className="journey-fill size-full" style={{ background: "var(--readiness-fill)" }} />
          </div>
          <p className="text-[13px] opacity-85">Next: internship on a Martians client project</p>
        </div>
      </Container>
    </section>
  );
}
