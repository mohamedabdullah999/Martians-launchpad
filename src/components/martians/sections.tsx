import Link from "next/link";
import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import {
  ArrowIcon,
  ArrowLink,
  buttonStyles,
  CheckList,
  cn,
  Container,
  Eyebrow,
  SectionHead,
} from "@/components/ui/primitives";
import { ArtPanel, FeatureCard } from "@/components/ui/Feature";
import { Icon } from "@/components/ui/Icon";
import { JourneyBot } from "@/components/ui/JourneyBot";
import { LaunchpadMark, MartiansMark } from "@/components/brand/BrandMarks";
import { BuildIcon, RocketIcon } from "@/components/ui/CardIcons";
import type {
  MediaPost,
  Partner,
  Service,
  SiteSettings,
  Solution,
} from "@/lib/content/types";
import { shown, type SectionData } from "@/lib/content/sections";
import { MediaCard } from "./MediaCard";

export function MartiansHero({
  s,
  services = [],
  solutions = [],
}: {
  s: SectionData<"martians.hero">;
  services?: Service[];
  solutions?: Solution[];
}) {
  if (!s.visible) return null;
  const points = shown(s.points).map((p) => p.text);
  const live = solutions.find((x) => x.status === "live");
  const names = services.map((x) => x.title);
  return (
    <section id="top" className="relative overflow-hidden">
      <NetworkCanvas />
      <Container className="relative flex flex-col items-center gap-7 pt-20 pb-24 text-center md:pt-24">
        <Eyebrow className="hero-fade">{s.eyebrow}</Eyebrow>
        <h1 className="max-w-[920px] font-serif text-[clamp(40px,6.2vw,76px)] leading-[1.1] font-normal tracking-[-0.02em] text-balance">
          <span className="hero-learn block">{s.title}</span>
          <span className="hero-earn block text-accent-heading">
            {s.highlight}
          </span>
        </h1>
        <p className="hero-fade max-w-[620px] text-[18px] leading-relaxed text-muted">
          {s.text}
        </p>
        <CheckList items={points} className="hero-fade justify-center" />
        <div className="hero-fade flex flex-wrap justify-center gap-3">
          <a
            href="#solutions"
            className={cn(buttonStyles.primary, buttonStyles.sizeLg)}
          >
            {s.primaryCta}
            <ArrowIcon />
          </a>
          <a
            href="#contact"
            className={cn(buttonStyles.ghost, buttonStyles.sizeLg)}
          >
            {s.secondaryCta}
          </a>
        </div>

        {/* The Martians mark in a large art panel, with real content around it */}
        {s.showMissionCard && (
          <div
            className="hero-fade relative mt-10 w-full max-w-[980px]"
            aria-hidden="true"
          >
            <div className="panel-art flex h-[clamp(280px,34vw,400px)] items-center justify-center rounded-[20px]">
              <MartiansMark
                size={230}
                className="hero-mark drop-shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
              />
              {names.length > 0 && (
                <div className="marquee-mask absolute inset-x-6 bottom-5 overflow-hidden">
                  <div className="marquee gap-2.5 [--marquee-time:36s]">
                    {[...names, ...names, ...names, ...names].map((n, i) => (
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
            {live && (
              <div className="absolute top-8 -left-6 hidden w-[250px] rounded-2xl border border-line bg-[var(--card-glass)] p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md lg:block">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold">{live.name}</span>
                  <span className="rounded-full bg-[var(--label-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--label-text)]">
                    ● Live
                  </span>
                </div>
                {live.tagline && (
                  <p className="mt-1 text-[13px] text-muted">{live.tagline}</p>
                )}
              </div>
            )}
            {names.length > 0 && (
              <div className="absolute -right-6 bottom-16 hidden w-[230px] rounded-2xl border border-line bg-[var(--card-glass)] p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md lg:block">
                <p className="text-[13px] text-muted">What we build</p>
                <ul className="mt-2 flex flex-col gap-1.5 text-[14px] font-medium">
                  {names.slice(0, 3).map((n) => (
                    <li key={n} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-accent" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

const missionIcons = ["rocket", "users", "chart", "shield"];

/** First two highlight cards get acted-out icons (build, grow); others use the static set. */
function MissionIcon({ index }: { index: number }) {
  if (index === 0) return <BuildIcon size={24} />;
  if (index === 1) return <RocketIcon size={24} />;
  return <Icon name={missionIcons[index % missionIcons.length]} />;
}

export function About({ s }: { s: SectionData<"martians.about"> }) {
  if (!s.visible) return null;
  const missions = shown(s.missions);
  return (
    <section id="about" aria-labelledby="about-title">
      <Container className="flex flex-col gap-14 py-24">
        <SectionHead
          eyebrow={s.eyebrow}
          title={s.title}
          id="about-title"
          text={<span className="whitespace-pre-line">{s.text}</span>}
        />
        {missions.length > 0 && (
          <ul className="mx-auto grid w-full max-w-[980px] gap-5 sm:grid-cols-2">
            {missions.map((m, i) => (
              <li
                key={i}
                className="card-in card-lift card-fx group relative flex flex-col gap-3.5 overflow-hidden rounded-[20px] border border-line bg-[var(--card-glass)] p-7 backdrop-blur-sm"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-chip text-chip-text">
                  <MissionIcon index={i} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
                  {m.title}
                </h3>
                <p className="leading-relaxed text-muted">{m.text}</p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

/** Picture side of a service card: the admin's image, or its icon on the art panel. */
function ServiceArt({ service }: { service: Service }) {
  if (service.imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- admin-provided image URL
      <img
        src={service.imageUrl}
        alt=""
        loading="lazy"
        className="h-full min-h-[260px] w-full rounded-[16px] object-cover"
      />
    );
  }
  return (
    <ArtPanel>
      <span className="flex size-24 items-center justify-center rounded-[28px] border border-white/15 bg-white/10 text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur">
        <Icon name={service.icon} size={44} />
      </span>
    </ArtPanel>
  );
}

/** Services as split feature cards (Andela style). */
export function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className="flex flex-col gap-6">
      {services.map((s, i) => (
        <FeatureCard
          key={s.id}
          flip={i % 2 === 1}
          tag="Service"
          title={s.title}
          text={s.summary}
          link={{ href: `/services/${s.slug}`, label: `Explore ${s.title}` }}
          art={<ServiceArt service={s} />}
        />
      ))}
    </div>
  );
}

/** Home page: only the services the admin marked "Show on home page". */
export function Services({
  services,
  s,
}: {
  services: Service[];
  s: SectionData<"martians.services">;
}) {
  const featured = services.filter((x) => x.featured);
  if (!s.visible || featured.length === 0) return null;
  return (
    <section id="services" aria-labelledby="services-title">
      <Container className="flex flex-col gap-14 py-24">
        <SectionHead
          eyebrow={s.eyebrow}
          title={s.title}
          id="services-title"
          aside={
            services.length > featured.length ? (
              <ArrowLink href="/services">
                {s.allLabel.replace(/\s*→\s*$/, "")}
              </ArrowLink>
            ) : undefined
          }
        />
        <ServiceCards services={featured} />
      </Container>
    </section>
  );
}

function SolutionArt({ solution }: { solution: Solution }) {
  if (solution.logoUrl) {
    return (
      <ArtPanel>
        {/* eslint-disable-next-line @next/next/no-img-element -- admin-provided logo URL */}
        <img
          src={solution.logoUrl}
          alt=""
          className="max-h-24 w-auto max-w-[220px] object-contain"
        />
      </ArtPanel>
    );
  }
  const live = solution.status === "live";
  return (
    <ArtPanel className="flex-col gap-5">
      {solution.slug === "launchpad" ? (
        <LaunchpadMark
          size={150}
          className="drop-shadow-[0_20px_50px_rgba(255,90,31,0.25)]"
        />
      ) : (
        <JourneyBot
          stage={live ? 4 : 1}
          size={120}
          state={live ? "current" : "upcoming"}
        />
      )}
      {solution.tagline && (
        <p className="font-serif text-[24px] text-white">{solution.tagline}</p>
      )}
    </ArtPanel>
  );
}

export function SolutionsGrid({
  solutions,
  s,
}: {
  solutions: Solution[];
  s?: SectionData<"martians.solutions">;
}) {
  if (s && !s.visible) return null;
  return (
    <section id="solutions" aria-labelledby="solutions-title">
      <Container className={cn("flex flex-col gap-14", s ? "py-24" : "pb-24")}>
        {s && (
          <SectionHead
            eyebrow={s.eyebrow}
            title={s.title}
            text={s.text}
            id="solutions-title"
          />
        )}
        <div className="flex flex-col gap-6">
          {solutions.map((x, i) => {
            const live = x.status === "live";
            return (
              <FeatureCard
                key={x.id}
                flip={i % 2 === 1}
                tag={live ? "Live" : "Coming soon"}
                title={x.name}
                text={x.summary}
                link={
                  live
                    ? { href: `/solutions/${x.slug}`, label: `Visit ${x.name}` }
                    : undefined
                }
                art={<SolutionArt solution={x} />}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function PartnerGrid({
  partners,
  detailed = false,
  emptyText = "Our first partner companies will appear here soon.",
}: {
  partners: Partner[];
  detailed?: boolean;
  emptyText?: string;
}) {
  if (partners.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line-strong p-8 text-center text-muted">
        {emptyText}
      </p>
    );
  }
  return (
    <ul
      className={
        detailed
          ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          : "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      }
    >
      {partners.map((p) => {
        const logo = p.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- admin-provided logo URL
          <img
            src={p.logoUrl}
            alt={p.name}
            loading="lazy"
            className="max-h-12 w-auto max-w-full object-contain"
          />
        ) : (
          <span className="text-lg font-semibold">{p.name}</span>
        );
        return (
          <li key={p.id} className="card-in">
            <Link
              href={`/partners/${p.slug}`}
              title={p.description || p.name}
              className={cn(
                "card-lift flex h-full rounded-2xl border border-line bg-surface",
                detailed
                  ? "flex-col gap-4 p-6"
                  : "h-24 items-center justify-center px-5 text-center",
              )}
            >
              {detailed ? (
                <>
                  <span className="flex h-16 items-center">{logo}</span>
                  {p.logoUrl && (
                    <span className="text-xl font-semibold">
                      {p.name}
                    </span>
                  )}
                  {p.description && (
                    <span className="text-sm leading-relaxed text-muted">
                      {p.description}
                    </span>
                  )}
                  <span className="mt-auto text-sm font-semibold text-primary-text">
                    Details →
                  </span>
                </>
              ) : (
                logo
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** One partner tile for the logo strip. */
function PartnerTile({ p }: { p: Partner }) {
  return (
    <Link
      href={`/partners/${p.slug}`}
      title={p.description || p.name}
      className="flex h-[72px] w-[200px] shrink-0 items-center justify-center rounded-xl border border-line bg-[var(--card-glass)] px-6 text-center opacity-85 grayscale transition hover:opacity-100 hover:grayscale-0"
    >
      {p.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- admin-provided logo URL
        <img
          src={p.logoUrl}
          alt={p.name}
          loading="lazy"
          className="max-h-9 w-auto max-w-full object-contain"
        />
      ) : (
        <span className="text-[17px] font-semibold">{p.name}</span>
      )}
    </Link>
  );
}

/** Home page: partner logos as a calm strip (Andela's "Trusted by"). */
export function PartnersSection({
  partners,
  email,
  s,
}: {
  partners: Partner[];
  email: string;
  s: SectionData<"martians.partners">;
}) {
  if (!s.visible) return null;
  const featured = partners.filter((p) => p.featured);
  const moving = featured.length > 5;
  return (
    <section id="partners" aria-labelledby="partners-title">
      <Container className="flex flex-col items-center gap-10 py-20">
        <SectionHead eyebrow={s.eyebrow} title={s.title} id="partners-title" />
        {featured.length === 0 ? (
          <p className="w-full max-w-[720px] rounded-2xl border border-dashed border-line-strong p-8 text-center text-muted">
            {s.emptyText}
          </p>
        ) : moving ? (
          <div className="marquee-mask w-full overflow-hidden">
            <div className="marquee gap-4">
              {[...featured, ...featured].map((p, i) => (
                <PartnerTile key={p.id + i} p={p} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-4">
            {featured.map((p) => (
              <PartnerTile key={p.id} p={p} />
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-5">
          {partners.length > 0 && (
            <ArrowLink href="/partners">All partners</ArrowLink>
          )}
          {s.showBecome && (
            <a
              href={`mailto:${email}?subject=Partnership`}
              className={cn(buttonStyles.ghost, buttonStyles.sizeMd)}
            >
              {s.becomeLabel}
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}

export function MediaHighlights({
  posts,
  s,
}: {
  posts: MediaPost[];
  s: SectionData<"martians.media">;
}) {
  if (!s.visible || posts.length === 0) return null;
  return (
    <section id="media" aria-labelledby="media-title">
      <Container className="flex flex-col gap-14 py-24">
        <SectionHead
          eyebrow={s.eyebrow}
          title={s.title}
          id="media-title"
          aside={
            <ArrowLink href="/media">
              {s.allLabel.replace(/\s*→\s*$/, "")}
            </ArrowLink>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <MediaCard key={p.id} post={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Contact({
  site,
  s,
}: {
  site: SiteSettings;
  s: SectionData<"martians.contact">;
}) {
  if (!s.visible) return null;
  const wa = site.whatsapp.replace(/\D/g, "");
  const items = [
    {
      icon: "phone",
      label: "Phone",
      value: site.phone,
      href: site.phone.startsWith("[") ? "" : `tel:${site.phone}`,
    },
    {
      icon: "mail",
      label: "Email",
      value: site.email,
      href: site.email.startsWith("[") ? "" : `mailto:${site.email}`,
    },
    { icon: "pin", label: "Office", value: site.address, href: "" },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title">
      <Container className="relative flex flex-wrap items-start gap-14 py-24">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
          <span>
            <Eyebrow>{s.eyebrow}</Eyebrow>
          </span>
          <h2
            id="contact-title"
            className="font-serif text-[clamp(36px,4.4vw,56px)] leading-[1.1] font-normal tracking-[-0.015em] text-balance"
          >
            {s.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted">{s.text}</p>
          <div className="flex flex-wrap gap-3.5">
            {!site.email.startsWith("[") && (
              <a
                href={`mailto:${site.email}`}
                className={cn(
                  buttonStyles.primary,
                  buttonStyles.sizeLg,
                  "font-bold",
                )}
              >
                {s.emailLabel}
                <ArrowIcon />
              </a>
            )}
            {wa && (
              <a
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonStyles.ghost, buttonStyles.sizeLg)}
              >
                {s.whatsappLabel}
              </a>
            )}
          </div>
        </div>
        <ul className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          {items.map((it) => {
            const body = (
              <>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-chip text-chip-text">
                  <Icon name={it.icon} />
                </span>
                <span>
                  <span className="block text-sm text-muted">{it.label}</span>
                  <span className="block text-lg font-semibold">
                    {it.value}
                  </span>
                </span>
              </>
            );
            const cls =
              "flex items-center gap-4 rounded-2xl border border-line bg-[var(--card-glass)] p-5 backdrop-blur";
            return (
              <li key={it.label}>
                {it.href ? (
                  <a
                    href={it.href}
                    className={cn(cls, "transition-colors hover:border-accent")}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
