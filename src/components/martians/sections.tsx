import Link from "next/link";
import { NetworkCanvas } from "@/components/network/NetworkCanvas";
import {
  ArrowIcon,
  buttonStyles,
  cn,
  Container,
  Eyebrow,
  SectionTitle,
} from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { JourneyBot } from "@/components/ui/JourneyBot";
import { MartiansMark } from "@/components/brand/BrandMarks";
import { CodeIcon, RocketIcon } from "@/components/ui/CardIcons";
import type {
  MediaPost,
  Partner,
  Service,
  SiteSettings,
  Solution,
} from "@/lib/content/types";
import { shown, type SectionData } from "@/lib/content/sections";
import { MediaCard } from "./MediaCard";

export function MartiansHero({ s }: { s: SectionData<"martians.hero"> }) {
  if (!s.visible) return null;
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-hero text-white"
    >
      <NetworkCanvas />
      <Container className="relative flex flex-wrap items-center gap-14 pt-[168px] pb-28">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          <Eyebrow className="hero-fade text-white">{s.eyebrow}</Eyebrow>
          <h1 className="font-display text-[clamp(36px,4.2vw,60px)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance">
            <span className="hero-learn block">{s.title}</span>
            <span className="hero-earn block text-accent">{s.highlight}</span>
          </h1>
          <p className="hero-fade max-w-[580px] text-[19px] leading-relaxed text-white/95">
            {s.text}
          </p>
          <div className="hero-fade flex flex-wrap gap-3.5">
            <a
              href="#solutions"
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
              href="#contact"
              className={cn(buttonStyles.outlineLight, buttonStyles.sizeLg)}
            >
              {s.secondaryCta}
            </a>
          </div>
        </div>

        {/* The Martians mark, large and alive */}
        {s.showMissionCard && (
          <div
            className="hero-fade hidden flex-[1_1_300px] justify-center md:flex"
            aria-hidden="true"
          >
            <MartiansMark
              size={360}
              className="hero-mark drop-shadow-[0_30px_70px_rgba(42,47,191,0.45)]"
            />
          </div>
        )}
      </Container>
    </section>
  );
}

const missionIcons = ["code", "rocket", "users", "chart"];

/** First two highlight cards get acted-out icons (build, grow); others use the static set. */
function MissionIcon({ index }: { index: number }) {
  if (index === 0) return <CodeIcon size={24} />;
  if (index === 1) return <RocketIcon size={24} />;
  return <Icon name={missionIcons[index % missionIcons.length]} />;
}

export function About({ s }: { s: SectionData<"martians.about"> }) {
  if (!s.visible) return null;
  const missions = shown(s.missions);
  return (
    <section id="about" aria-labelledby="about-title">
      <Container className="flex flex-wrap items-start gap-14 py-28">
        <div className="reveal flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionTitle>
            <span id="about-title">{s.title}</span>
          </SectionTitle>
          <p className="max-w-[560px] text-[17px] leading-relaxed whitespace-pre-line text-muted">
            {s.text}
          </p>
        </div>
        {missions.length > 0 && (
          <ul className="grid min-w-0 flex-[1_1_420px] gap-5 sm:grid-cols-2">
            {missions.map((m, i) => (
              <li
                key={i}
                className="card-in card-lift card-fx group relative flex flex-col gap-3.5 overflow-hidden rounded-[20px] border border-line bg-surface p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-chip text-chip-text">
                  <MissionIcon index={i} />
                </span>
                <h3 className="font-display text-2xl font-bold">{m.title}</h3>
                <p className="leading-relaxed text-muted">{m.text}</p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

/** Services as an editorial list: one row each, icon, name, line, arrow. */
export function ServiceCards({ services }: { services: Service[] }) {
  return (
    <ul className="border-b border-line">
      {services.map((s) => (
        <li key={s.id} className="card-in border-t border-line">
          <Link
            href={`/services/${s.slug}`}
            className="group grid grid-cols-[48px_1fr_auto] items-center gap-x-6 gap-y-1 py-7 transition-colors hover:text-accent md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.3fr)_auto]"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-chip text-chip-text transition-colors group-hover:bg-accent group-hover:text-ink md:size-14">
              <Icon name={s.icon} />
            </span>
            <h3 className="font-display text-2xl font-bold tracking-[-0.01em] md:text-[28px]">
              {s.title}
            </h3>
            <p className="col-start-2 leading-relaxed text-muted md:col-start-3 md:row-start-1">
              {s.summary}
            </p>
            <span
              className="col-start-3 row-start-1 text-2xl transition-transform duration-300 group-hover:translate-x-1.5 md:col-start-4"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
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
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-section-alt"
    >
      <Container className="flex flex-col gap-12 py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[720px] flex-col gap-4">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle>
              <span id="services-title">{s.title}</span>
            </SectionTitle>
          </div>
          {services.length > featured.length && (
            <Link
              href="/services"
              className="font-semibold text-primary-text hover:underline"
            >
              {s.allLabel}
            </Link>
          )}
        </div>
        <ServiceCards services={featured} />
      </Container>
    </section>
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
  const heading = Boolean(s);
  return (
    <section id="solutions" aria-labelledby="solutions-title">
      <Container
        className={cn("flex flex-col gap-12", heading ? "py-28" : "pb-28")}
      >
        {s && (
          <div className="reveal flex max-w-[720px] flex-col gap-4">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle>
              <span id="solutions-title">{s.title}</span>
            </SectionTitle>
            {s.text && (
              <p className="text-[17px] leading-relaxed text-muted">{s.text}</p>
            )}
          </div>
        )}
        <ul className="grid gap-6 md:grid-cols-2">
          {solutions.map((s, i) => {
            const live = s.status === "live";
            const featured = i === 0 && live;
            const inner = (
              <>
                <div className="flex items-center justify-between gap-4">
                  {s.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- admin-provided logo URL
                    <img
                      src={s.logoUrl}
                      alt=""
                      className="h-12 w-auto max-w-[160px] object-contain"
                    />
                  ) : (
                    <span
                      className={cn(
                        "flex size-14 items-center justify-center rounded-2xl",
                        featured ? "bg-white/12" : "bg-chip",
                      )}
                    >
                      <JourneyBot
                        stage={live ? 4 : 1}
                        size={46}
                        state={featured ? "current" : "upcoming"}
                      />
                    </span>
                  )}
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      live
                        ? "bg-accent text-ink"
                        : "border border-line-strong text-muted",
                    )}
                  >
                    {live ? "Live" : "Coming soon"}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[28px] leading-tight font-bold">
                    {s.name}
                  </h3>
                  {s.tagline && (
                    <p
                      className={cn(
                        "font-semibold",
                        featured ? "text-accent" : "text-primary-text",
                      )}
                    >
                      {s.tagline}
                    </p>
                  )}
                </div>
                <p
                  className={cn(
                    "leading-relaxed",
                    featured ? "text-white/85" : "text-muted",
                  )}
                >
                  {s.summary}
                </p>
                {live && (
                  <span className="mt-auto inline-flex items-center gap-2 font-semibold">
                    Visit {s.name}
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                )}
              </>
            );
            const cls = cn(
              "card-lift group flex h-full flex-col gap-5 rounded-[24px] border p-8",
              featured
                ? "border-transparent [background:var(--access-bg)] text-white"
                : "border-line bg-surface",
            );
            return (
              <li key={s.id} className="card-in">
                {live ? (
                  <Link href={`/solutions/${s.slug}`} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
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
          <span className="font-display text-lg font-bold">{p.name}</span>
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
                    <span className="font-display text-xl font-bold">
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

/** Home page: only the partners the admin marked "Show on home page". */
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
  return (
    <section
      id="partners"
      aria-labelledby="partners-title"
      className="bg-section-alt"
    >
      <Container className="flex flex-col gap-10 py-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle>
              <span id="partners-title">{s.title}</span>
            </SectionTitle>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {partners.length > 0 && (
              <Link
                href="/partners"
                className="font-semibold text-primary-text hover:underline"
              >
                All partners →
              </Link>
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
        </div>
        <PartnerGrid partners={featured} emptyText={s.emptyText} />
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
      <Container className="flex flex-col gap-12 py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle>
              <span id="media-title">{s.title}</span>
            </SectionTitle>
          </div>
          <Link
            href="/media"
            className="font-semibold text-primary-text hover:underline"
          >
            {s.allLabel}
          </Link>
        </div>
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-hero text-white"
    >
      <Container className="relative flex flex-wrap items-start gap-14 py-28">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
          <Eyebrow className="text-apply-eyebrow">{s.eyebrow}</Eyebrow>
          <h2
            id="contact-title"
            className="font-display text-[clamp(36px,4.4vw,60px)] leading-[1.02] font-bold tracking-[-0.03em] text-balance"
          >
            {s.title}
          </h2>
          <p className="text-lg leading-relaxed text-apply-muted">{s.text}</p>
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
                className={cn(buttonStyles.outlineLight, buttonStyles.sizeLg)}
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
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Icon name={it.icon} />
                </span>
                <span>
                  <span className="block text-sm text-apply-muted">
                    {it.label}
                  </span>
                  <span className="block text-lg font-semibold">
                    {it.value}
                  </span>
                </span>
              </>
            );
            const cls =
              "flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur";
            return (
              <li key={it.label}>
                {it.href ? (
                  <a
                    href={it.href}
                    className={cn(
                      cls,
                      "transition-colors hover:border-white/40",
                    )}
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
