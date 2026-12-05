import Image from "next/image";
import { brand } from "@/config/brand";
import { partners } from "@/content/site";
import { Container, Eyebrow } from "@/components/ui/primitives";

const MIN_PARTNERS_TO_SHOW = 3;
const PLACEHOLDER_SLOTS = 6;

/**
 * Shows confirmed partner logos. Until at least 3 are confirmed, placeholder
 * slots appear in development and the whole section is hidden in production,
 * so the live site never shows fake social proof.
 */
export function Partners() {
  const ready = partners.length >= MIN_PARTNERS_TO_SHOW;
  if (!ready && process.env.NODE_ENV === "production") return null;

  return (
    <section aria-labelledby="partners-title">
      <Container className="flex flex-col items-center gap-10 py-28 text-center">
        <div className="reveal flex flex-col items-center gap-3.5">
          <Eyebrow>Partner companies</Eyebrow>
          <h2 id="partners-title" className="font-display text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-bold tracking-[-0.02em] text-balance">
            The companies on the other side of the bridge
          </h2>
        </div>
        <ul className="flex w-full flex-wrap justify-center gap-4">
          {ready
            ? partners.map((p) => (
                <li key={p.name} className="flex h-22 max-w-[190px] flex-[1_1_160px] items-center justify-center rounded-2xl border border-line bg-surface p-4">
                  <Image src={p.logo} alt={p.name} width={140} height={48} className="max-h-12 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
                </li>
              ))
            : Array.from({ length: PLACEHOLDER_SLOTS }, (_, i) => (
                <li key={i} className="flex h-22 max-w-[190px] flex-[1_1_160px] items-center justify-center rounded-2xl border-[1.5px] border-dashed border-line-strong text-sm font-medium text-muted">
                  Partner logo
                </li>
              ))}
        </ul>
        <p className="text-muted">
          Hiring interns?{" "}
          <a href={`mailto:${brand.contact.email}?subject=Partnership`} className="font-semibold text-primary-text underline-offset-2 hover:underline">
            Partner with us →
          </a>
        </p>
      </Container>
    </section>
  );
}
