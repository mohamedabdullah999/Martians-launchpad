import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPartner, getPartners } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import { Prose } from "@/components/martians/Prose";
import { buttonStyles, cn, Container } from "@/components/ui/primitives";

const PLACEHOLDER = "_";

export async function generateStaticParams() {
  const slugs = (await getPartners()).map((p) => ({ slug: p.slug }));
  // Cache Components needs at least one entry; the placeholder renders a 404.
  return slugs.length ? slugs : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/partners/[slug]">): Promise<Metadata> {
  const p = await getPartner((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/partners/${p.slug}` },
  };
}

export default async function PartnerPage({
  params,
}: PageProps<"/partners/[slug]">) {
  const { slug } = await params;
  const partner = await getPartner(slug);
  if (!partner) notFound();

  return (
    <MartiansShell>
      <section className="relative overflow-hidden border-b border-line bg-hero text-white">
        <NetworkCanvas />
        <Container className="relative flex flex-col gap-6 pt-16 pb-20">
          <Link
            href="/partners"
            className="self-start text-sm font-semibold text-white/80 hover:text-white"
          >
            ← All partners
          </Link>
          {partner.logoUrl && (
            <span className="flex h-24 w-48 items-center justify-center rounded-2xl bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- admin-provided logo URL */}
              <img
                src={partner.logoUrl}
                alt={`${partner.name} logo`}
                className="max-h-full max-w-full object-contain"
              />
            </span>
          )}
          <h1 className="font-serif text-[clamp(40px,5.6vw,76px)] leading-[1.1] font-normal tracking-[-0.015em] text-balance">
            {partner.name}
          </h1>
          {partner.description && (
            <p className="max-w-[640px] text-[19px] leading-relaxed text-white/90">
              {partner.description}
            </p>
          )}
          {partner.websiteUrl && (
            <a
              href={partner.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonStyles.outlineLight,
                buttonStyles.sizeMd,
                "self-start",
              )}
            >
              Visit website ↗
            </a>
          )}
        </Container>
      </section>
      <Container className="max-w-[860px] py-20">
        <Prose text={partner.details || "More about this partnership soon."} />
      </Container>
    </MartiansShell>
  );
}
