import type { CSSProperties } from "react";
import { shown, type SectionData } from "@/lib/content/sections";
import { Container, Eyebrow, SectionTitle } from "@/components/ui/primitives";

// pathLength=1 lets CSS "draw" each stroke as the card scrolls in (.icon-draw).
const cardIcons = [
  <>
    <path key="a" pathLength={1} d="M2 8l10-5 10 5-10 5z" />
    <path key="b" pathLength={1} d="M6 10v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
  </>,
  <>
    <rect key="a" pathLength={1} x="3" y="7" width="18" height="13" rx="2" />
    <path
      key="b"
      pathLength={1}
      d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"
    />
  </>,
  <>
    <path key="d" pathLength={1} d="M7 15.5l3.5-2.5M13.8 10.8 17 8.5" />
    {/* the three nodes light up one after another, like a signal passing through */}
    <circle key="a" className="node-pulse" cx="5" cy="17" r="2.5" />
    <circle
      key="c"
      className="node-pulse [animation-delay:0.4s]"
      cx="12"
      cy="12"
      r="2"
    />
    <circle
      key="b"
      className="node-pulse [animation-delay:0.8s]"
      cx="19"
      cy="7"
      r="2.5"
    />
  </>,
];

function CardIcon({ index }: { index: number }) {
  return (
    <svg
      className="icon-draw transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-6"
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke={index === 2 ? "var(--access-icon)" : "var(--primary-text)"}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {cardIcons[index]}
    </svg>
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
                  className="card-in card-glow card-lift border-sweep border-sweep-on group relative flex flex-col gap-3.5 overflow-hidden rounded-[20px] border border-transparent [background:var(--access-bg)] p-8 text-white"
                >
                  <span className="card-shimmer" aria-hidden="true" />
                  <CardIcon index={card.index} />
                  <h3 className="font-display text-2xl font-bold">
                    {card.title}
                  </h3>
                  <p className="leading-relaxed text-white/90">{card.text}</p>
                </li>
              ) : (
                <li
                  key={card.index}
                  className="card-in card-glow card-lift border-sweep border-sweep-on group relative flex flex-col gap-3.5 overflow-hidden rounded-[20px] border border-line bg-surface p-8"
                  style={
                    { "--fx-delay": `${card.index * -1.1}s` } as CSSProperties
                  }
                >
                  <span className="card-shimmer" aria-hidden="true" />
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
                    className="us-head relative w-[22%] bg-chip px-7 py-5 font-bold text-chip-text"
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
