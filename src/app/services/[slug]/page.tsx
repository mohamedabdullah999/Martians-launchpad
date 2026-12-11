import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSection, getService, getServices } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import { Prose } from "@/components/martians/Prose";
import { Icon } from "@/components/ui/Icon";
import { ArrowIcon, buttonStyles, cn, Container } from "@/components/ui/primitives";

const PLACEHOLDER = "_";

export async function generateStaticParams() {
  const slugs = (await getServices()).map((s) => ({ slug: s.slug }));
  // Cache Components needs at least one entry; the placeholder renders a 404.
  return slugs.length ? slugs : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = await getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [service, all, pages] = await Promise.all([getService(slug), getServices(), getSection("martians.pages")]);
  if (!service) notFound();
  const others = all.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <MartiansShell>
      <section className="relative overflow-hidden border-b border-line bg-hero text-white">
        <NetworkCanvas />
        <Container className="relative flex flex-col gap-6 pt-[150px] pb-20">
          <Link href="/services" className="self-start text-sm font-semibold text-white/80 hover:text-white">
            ← All services
          </Link>
          <span className="flex size-16 items-center justify-center rounded-2xl bg-white/10">
            <Icon name={service.icon} size={30} />
          </span>
          <h1 className="max-w-[860px] font-display text-[clamp(40px,5.6vw,76px)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance">
            {service.title}
          </h1>
          {service.summary && <p className="max-w-[640px] text-[19px] leading-relaxed text-white/90">{service.summary}</p>}
        </Container>
      </section>

      <Container className="flex flex-wrap gap-14 py-20">
        <article className="flex min-w-0 flex-[999_1_560px] flex-col gap-8">
          {service.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- admin-provided image URL
            <img src={service.imageUrl} alt="" className="w-full rounded-[24px] border border-line object-cover" />
          )}
          <Prose text={service.details || service.summary} />
        </article>
        <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-4 self-start rounded-[24px] border border-line bg-surface p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-bold">{pages.serviceBoxTitle}</h2>
          <p className="text-muted">{pages.serviceBoxText}</p>
          <Link href="/#contact" className={cn(buttonStyles.primary, buttonStyles.sizeMd, "self-start")}>
            {pages.serviceBoxButton}
            <ArrowIcon />
          </Link>
        </aside>
      </Container>

      {others.length > 0 && (
        <Container className="flex flex-col gap-6 pb-28">
          <h2 className="font-display text-3xl font-bold">{pages.otherServices}</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.slug}`} className="card-glow card-lift group flex h-full flex-col gap-3 rounded-[20px] border border-line bg-surface p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-chip text-chip-text">
                    <Icon name={s.icon} />
                  </span>
                  <span className="font-display text-lg font-bold">{s.title}</span>
                  <span className="text-sm text-muted">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}
    </MartiansShell>
  );
}
