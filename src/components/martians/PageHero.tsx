import { Eyebrow } from "@/components/ui/primitives";
import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import { Container } from "@/components/ui/primitives";

/** Compact hero for inner pages of the Martians site. */
export function PageHero({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <section className="relative mb-16 overflow-hidden border-b border-line bg-hero text-white">
      <NetworkCanvas />
      <Container className="relative flex flex-col gap-4 pt-16 pb-20">
        <Eyebrow className="text-apply-eyebrow">{eyebrow}</Eyebrow>
        <h1 className="max-w-[820px] font-serif text-[clamp(38px,5vw,68px)] leading-[1.1] font-normal tracking-[-0.015em] text-balance">
          {title}
        </h1>
      </Container>
    </section>
  );
}
