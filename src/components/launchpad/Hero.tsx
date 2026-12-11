import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import {
  ArrowIcon,
  buttonStyles,
  cn,
  Container,
  Eyebrow,
} from "@/components/ui/primitives";
import { LaunchpadMark } from "@/components/brand/BrandMarks";
import { shown, type SectionData } from "@/lib/content/sections";

export function Hero({ s }: { s: SectionData<"launchpad.hero"> }) {
  if (!s.visible) return null;
  const pillars = shown(s.pillars);
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-hero text-white"
    >
      <NetworkCanvas />
      <Container className="relative flex flex-wrap items-center gap-14 pt-20 pb-28">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          {s.showBadge && (
            <Eyebrow className="hero-fade text-white">{s.badge}</Eyebrow>
          )}

          <h1 className="font-serif text-[clamp(48px,7.4vw,104px)] leading-[1.02] font-normal tracking-[-0.02em]">
            <span className="hero-learn block">
              {s.line1}{" "}
              <span className="text-[var(--learn-word)]">{s.word1}</span>
            </span>
            <span className="flex flex-wrap items-center gap-[0.18em]">
              <span
                className="hero-line inline-block h-[0.09em] w-[1.4em] rounded-full bg-[linear-gradient(90deg,var(--learn-word)_0_50%,var(--accent)_50%_100%)]"
                aria-hidden="true"
              />
              <span className="hero-earn">
                {s.line2} <span className="text-accent">{s.word2}</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade max-w-[560px] text-[19px] leading-relaxed text-white/95">
            {s.text}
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
              {s.primaryCta}
              <ArrowIcon />
            </a>
            <a
              href="#internships"
              className={cn(buttonStyles.outlineLight, buttonStyles.sizeLg)}
            >
              {s.secondaryCta}
            </a>
          </div>

          {pillars.length > 0 && (
            <ul className="hero-fade flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-3 text-[15px] font-medium">
              {pillars.map((p, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span
                    className="size-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {p.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* The Launchpad mark, large: the flame flickers, the eyes blink */}
        {s.showCard && (
          <div
            className="hero-fade hidden flex-[1_1_300px] justify-center md:flex"
            aria-hidden="true"
          >
            <LaunchpadMark
              size={320}
              className="hero-mark drop-shadow-[0_30px_60px_rgba(255,90,31,0.18)]"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
