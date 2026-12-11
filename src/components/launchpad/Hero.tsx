import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import {
  ArrowIcon,
  buttonStyles,
  CheckList,
  cn,
  Container,
  Eyebrow,
} from "@/components/ui/primitives";
import { LaunchpadMark } from "@/components/brand/BrandMarks";
import { shown, type SectionData } from "@/lib/content/sections";

/** Launchpad hero, Andela style: centred serif title, checks, then a large art panel. */
export function Hero({
  s,
  programNames = [],
}: {
  s: SectionData<"launchpad.hero">;
  programNames?: string[];
}) {
  if (!s.visible) return null;
  const pillars = shown(s.pillars).map((p) => p.text);
  return (
    <section id="top" className="relative overflow-hidden">
      <NetworkCanvas />
      <Container className="relative flex flex-col items-center gap-7 pt-20 pb-24 text-center md:pt-24">
        {s.showBadge && <Eyebrow className="hero-fade">{s.badge}</Eyebrow>}

        <h1 className="font-serif text-[clamp(52px,8.4vw,112px)] leading-[1.02] font-normal tracking-[-0.025em]">
          <span className="hero-learn block">
            {s.line1}{" "}
            <span className="text-[var(--learn-word)]">{s.word1}</span>
          </span>
          <span className="hero-earn block">
            {s.line2} <span className="text-accent-heading">{s.word2}</span>
          </span>
        </h1>

        <p className="hero-fade max-w-[620px] text-[18px] leading-relaxed text-muted">
          {s.text}
        </p>

        <CheckList items={pillars} className="hero-fade justify-center" />

        <div className="hero-fade flex flex-wrap justify-center gap-3">
          <a
            href="#apply"
            className={cn(buttonStyles.primary, buttonStyles.sizeLg)}
          >
            {s.primaryCta}
            <ArrowIcon />
          </a>
          <a
            href="#internships"
            className={cn(buttonStyles.ghost, buttonStyles.sizeLg)}
          >
            {s.secondaryCta}
          </a>
        </div>

        {/* The Launchpad mark in a large art panel; program names run along the bottom */}
        {s.showCard && (
          <div
            className="hero-fade relative mt-10 w-full max-w-[980px]"
            aria-hidden="true"
          >
            <div className="panel-art flex h-[clamp(280px,34vw,400px)] items-center justify-center rounded-[20px]">
              <LaunchpadMark
                size={220}
                className="hero-mark drop-shadow-[0_30px_60px_rgba(255,90,31,0.22)]"
              />
              {programNames.length > 0 && (
                <div className="marquee-mask absolute inset-x-6 bottom-5 overflow-hidden">
                  <div className="marquee gap-2.5 [--marquee-time:36s]">
                    {[
                      ...programNames,
                      ...programNames,
                      ...programNames,
                      ...programNames,
                    ].map((n, i) => (
                      <span
                        key={i}
                        className="shrink-0 rounded-full bg-white/95 px-3.5 py-1.5 text-[13px] font-medium text-ink"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
