import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getSection,
  getSolution,
  getSolutionLists,
  getSolutions,
} from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import { Faq } from "@/components/launchpad/Faq";
import {
  buttonStyles,
  cn,
  Container,
  Eyebrow,
  SectionTitle,
} from "@/components/ui/primitives";

/**
 * Generic page for any solution added from the admin. Launchpad has its own
 * hand-built page at /solutions/launchpad, which takes priority over this route.
 */

const PLACEHOLDER = "_";

export async function generateStaticParams() {
  const slugs = (await getSolutions())
    .filter((s) => s.slug !== "launchpad" && s.status === "live")
    .map((s) => ({ slug: s.slug }));
  // Cache Components needs at least one entry; the placeholder renders a 404.
  return slugs.length ? slugs : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getSolution(slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.summary,
    alternates: { canonical: `/solutions/${s.slug}` },
  };
}

export default async function SolutionPage({
  params,
}: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = slug === PLACEHOLDER ? null : await getSolution(slug);
  if (!s || s.status !== "live") notFound();
  const [{ features, faqs }, pages] = await Promise.all([
    getSolutionLists(slug),
    getSection("martians.pages"),
  ]);

  return (
    <MartiansShell>
      <section className="relative overflow-hidden border-b border-line bg-hero text-white">
        <NetworkCanvas />
        <Container className="relative flex flex-col gap-6 pt-16 pb-24">
          <Eyebrow className="text-apply-eyebrow">
            {pages.solutionLabel}
          </Eyebrow>
          {s.logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- admin-provided logo URL
            <img
              src={s.logoUrl}
              alt=""
              className="h-16 w-auto self-start object-contain"
            />
          )}
          <h1 className="max-w-[880px] font-serif text-[clamp(44px,6vw,84px)] leading-[1.1] font-normal tracking-[-0.015em] text-balance">
            {s.name}
          </h1>
          {s.tagline && <p className="text-2xl text-accent">{s.tagline}</p>}
          <p className="max-w-[620px] text-[19px] leading-relaxed text-white/90">
            {s.summary}
          </p>
          <Link
            href="/#contact"
            className={cn(
              buttonStyles.primary,
              buttonStyles.sizeLg,
              "self-start font-bold",
            )}
          >
            {pages.serviceBoxButton}
          </Link>
        </Container>
      </section>
      {features.length > 0 && (
        <section aria-labelledby="features-title">
          <Container className="flex flex-col gap-10 py-24">
            <Eyebrow>{pages.solutionFeaturesLabel}</Eyebrow>
            <SectionTitle className="-mt-6">
              <span id="features-title">
                {pages.solutionFeatures} {s.name}
              </span>
            </SectionTitle>
            <ul className="grid gap-5 md:grid-cols-3">
              {features.map((f) => (
                <li
                  key={f.id}
                  className="card-in card-lift card-bar flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-7"
                >
                  <h3 className="text-xl font-semibold">{f.title}</h3>
                  <p className="leading-relaxed text-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
      {faqs.length > 0 && (
        <Faq faqs={faqs} ctaHref="/#contact" ctaLabel="Talk to us →" />
      )}
    </MartiansShell>
  );
}
