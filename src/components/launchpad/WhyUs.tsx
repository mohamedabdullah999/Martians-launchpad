import { shown, type SectionData } from "@/lib/content/sections";
import {
  AccessIcon,
  EducationIcon,
  PreparationIcon,
} from "@/components/ui/CardIcons";
import { Container, Eyebrow, SectionTitle } from "@/components/ui/primitives";

const cardIcons = [EducationIcon, PreparationIcon, AccessIcon];

function CardIcon({ index }: { index: number }) {
  const Glyph = cardIcons[index] ?? EducationIcon;
  return (
    <Glyph color={index === 2 ? "var(--access-icon)" : "var(--primary-text)"} />
  );
}

export function WhyUs({ s }: { s: SectionData<"launchpad.why"> }) {
  if (!s.visible) return null;
  const cards = s.cards
    .map((c, index) => ({ ...c, index }))
    .filter((c) => c.visible);
  const rows = shown(s.rows);
  return (
    <section aria-labelledby="why-title" className="bg-section-alt">
      <Container className="flex flex-col gap-14 py-28">
        <div className="reveal flex max-w-[680px] flex-col gap-3.5">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionTitle>
            <span id="why-title">{s.title}</span>
          </SectionTitle>
          <p className="text-[17px] leading-relaxed text-muted">{s.text}</p>
        </div>

        {cards.length > 0 && (
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
            {cards.map((card) =>
              card.index === 2 ? (
                <li
                  key={card.index}
                  className="card-in card-lift card-fx group relative flex flex-col gap-3.5 overflow-hidden rounded-[20px] border border-transparent [background:var(--access-bg)] p-8 text-white"
                >
                  <CardIcon index={card.index} />
                  <h3 className="font-display text-2xl font-bold">
                    {card.title}
                  </h3>
                  <p className="leading-relaxed text-white/90">{card.text}</p>
                </li>
              ) : (
                <li
                  key={card.index}
                  className="card-in card-lift card-fx group relative flex flex-col gap-3.5 overflow-hidden rounded-[20px] border border-line bg-surface p-8"
                >
                  <CardIcon index={card.index} />
                  <h3 className="font-display text-2xl font-bold">
                    {card.title}
                  </h3>
                  <p className="leading-relaxed text-muted">{card.text}</p>
                </li>
              ),
            )}
          </ul>
        )}

        {s.showTable && rows.length > 0 && (
          <div className="reveal overflow-x-auto rounded-[20px] border border-line bg-surface">
            <table className="w-full min-w-[560px] border-collapse text-base">
              <caption className="sr-only">
                {`${s.colLabel}: ${s.colThem} compared with ${s.colUs}`}
              </caption>
              <thead>
                <tr className="text-left">
                  <th
                    scope="col"
                    className="px-7 py-5 font-semibold text-muted"
                  >
                    {s.colLabel}
                  </th>
                  <th
                    scope="col"
                    className="w-[22%] px-7 py-5 font-semibold text-muted"
                  >
                    {s.colThem}
                  </th>
                  <th
                    scope="col"
                    className="relative w-[22%] bg-chip px-7 py-5 font-bold text-chip-text"
                  >
                    {s.colUs}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.label}
                    className="row-in group/row border-t border-line transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_6%,transparent)]"
                  >
                    <th
                      scope="row"
                      className="px-7 py-4.5 text-left font-normal"
                    >
                      {row.label}
                    </th>
                    <td className="px-7 py-4.5 text-muted">{row.them}</td>
                    <td className="bg-chip px-7 py-4.5 font-semibold text-chip-text">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className="size-2 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover/row:scale-150"
                          aria-hidden="true"
                        />
                        <span className="transition-colors duration-300 group-hover/row:text-text">
                          {row.us}
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Container>
    </section>
  );
}
