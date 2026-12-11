import { Eyebrow } from "@/components/ui/primitives";
import { ApplicationForm } from "@/components/application-form/ApplicationForm";
import { Container } from "@/components/ui/primitives";
import { shown, type SectionData } from "@/lib/content/sections";

export function Apply({
  fields,
  contact,
  s,
}: {
  fields: string[];
  contact: string;
  s: SectionData<"launchpad.apply">;
}) {
  if (!s.visible) return null;
  const reassurance = shown(s.points);
  return (
    <section
      id="apply"
      aria-labelledby="apply-title"
      className="bg-hero text-white"
    >
      <Container className="relative flex flex-wrap items-start gap-14 py-28">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5.5 lg:sticky lg:top-28">
          <Eyebrow className="text-apply-eyebrow">{s.eyebrow}</Eyebrow>
          <h2
            id="apply-title"
            className="font-serif text-[clamp(32px,3.4vw,46px)] leading-[1.12] font-normal tracking-[-0.015em] text-balance"
          >
            {s.title}{" "}
            <span className="text-apply-highlight underline decoration-accent decoration-[0.08em] underline-offset-[0.14em]">
              {s.highlight}
            </span>
          </h2>
          <p className="text-lg leading-relaxed text-apply-muted">{s.text}</p>
          {reassurance.length > 0 && (
            <ul className="flex flex-col gap-3 text-[15px] text-apply-muted">
              {reassurance.map((r) => (
                <li key={r.text} className="flex items-center gap-2.5">
                  <span
                    className="size-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {r.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="min-w-0 flex-[999_1_560px] rounded-[28px] border border-form-line bg-form p-6 text-text shadow-[0_30px_60px_rgba(0,0,0,0.25)] sm:p-9">
          <ApplicationForm fields={fields} contact={contact} />
        </div>
      </Container>
    </section>
  );
}
