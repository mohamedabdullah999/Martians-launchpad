import type { Program } from "@/lib/content/types";
import type { SectionData } from "@/lib/content/sections";
import { Container, SectionHead } from "@/components/ui/primitives";
import { ProgramApplyLink } from "./ProgramApplyLink";

export function Programs({
  programs,
  s,
}: {
  programs: Program[];
  s: SectionData<"launchpad.programs">;
}) {
  if (!s.visible) return null;
  return (
    <section id="programs" aria-labelledby="programs-title">
      <Container className="flex flex-col gap-14 py-24">
        <SectionHead
          eyebrow={s.eyebrow}
          title={s.title}
          text={s.text}
          id="programs-title"
          aside={
            s.showNote && s.note ? (
              <span className="rounded-full border border-dashed border-line-strong px-3.5 py-1.5 text-[13px] font-medium text-muted">
                {s.note}
              </span>
            ) : undefined
          }
        />

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-5">
          {programs.map((p) => (
            <li
              key={p.id}
              className="card-in card-lift group flex flex-col gap-4 rounded-[20px] border border-line bg-[var(--card-glass)] p-7 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="label-chip">{p.level}</span>
                <span className="text-[13px] text-muted">{p.duration}</span>
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
                {p.name}
              </h3>
              <p className="text-[15px] leading-relaxed text-muted">
                {p.description}
              </p>
              {p.skills.length > 0 && (
                <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
                  {p.skills.map((k) => (
                    <li
                      key={k}
                      className="rounded-full border border-line px-2.5 py-1 text-[12.5px] text-muted"
                    >
                      {k}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto flex items-center justify-end border-t border-line pt-4 text-sm">
                <ProgramApplyLink program={p.name} />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
