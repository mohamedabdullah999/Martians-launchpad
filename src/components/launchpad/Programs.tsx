import type { Program } from "@/lib/content/types";
import type { SectionData } from "@/lib/content/sections";
import { Container, Eyebrow, SectionTitle } from "@/components/ui/primitives";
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
    <section
      id="programs"
      aria-labelledby="programs-title"
      className="bg-section-alt"
    >
      <Container className="flex flex-col gap-12 py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[620px] flex-col gap-3.5">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle>
              <span id="programs-title">{s.title}</span>
            </SectionTitle>
            <p className="text-[17px] leading-relaxed text-muted">{s.text}</p>
          </div>
          {s.showNote && s.note && (
            <span className="rounded-full border border-dashed border-line-strong bg-surface px-3.5 py-2 text-[13px] font-semibold">
              {s.note}
            </span>
          )}
        </div>

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-6">
          {programs.map((p, i) => (
            <li
              key={p.id}
              className="card-in card-glow card-lift group flex flex-col gap-4 overflow-hidden rounded-[20px] border border-line bg-surface p-7"
            >
              <span
                className={`absolute inset-x-0 top-0 h-1 transition-[height] duration-300 group-hover:h-1.5 ${i < programs.length / 2 ? "bg-primary" : "bg-accent"}`}
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-3">
                <span
                  className="flex size-11 items-center justify-center rounded-xl bg-chip font-mono text-sm font-medium text-chip-text transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  aria-hidden="true"
                >
                  {p.code}
                </span>
                <span className="rounded-full bg-bg-alt px-2.5 py-1 text-xs font-semibold text-muted">
                  {p.level}
                </span>
              </div>
              <h3 className="font-display text-[22px] font-bold">{p.name}</h3>
              <p className="text-[15px] leading-relaxed text-muted">
                {p.description}
              </p>
              <p className="text-[13px] text-muted">
                <span className="sr-only">Skills: </span>
                {p.skills.join(" · ")}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
                <span className="text-muted">{p.duration}</span>
                <ProgramApplyLink program={p.name} />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
