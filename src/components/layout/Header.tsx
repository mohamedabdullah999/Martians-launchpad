"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { buttonStyles, ChevronChip, cn } from "@/components/ui/primitives";
import { LaunchpadMark, MartiansMark } from "@/components/brand/BrandMarks";
import { JourneyBot } from "@/components/ui/JourneyBot";
import { Icon } from "@/components/ui/Icon";

export type NavLink = { label: string; href: string };

/** Picture at the top of a menu column. */
export type MenuArt =
  | { kind: "martians" }
  | { kind: "launchpad" }
  | { kind: "bot"; stage?: 1 | 2 | 3 | 4 }
  | { kind: "icon"; name: string }
  | { kind: "image"; src: string };

/** One column of a mega menu (Andela style). */
export type MenuColumn = {
  tag?: string;
  title: string;
  text?: string;
  href: string;
  cta: string;
  art?: MenuArt;
  links?: NavLink[];
};

export type MenuItem = NavLink & { columns?: MenuColumn[]; more?: NavLink };

export type Announcement = { text: string; linkLabel: string; href: string };

/**
 * Shared header for the Martians site and every solution page:
 * optional announcement strip, then a sticky bar with the logo, menu items
 * (items with columns open a full-width panel), theme switch and one button.
 */
export function Header({
  name,
  homeHref = "/",
  links,
  cta,
  announcement,
}: {
  name?: string;
  homeHref?: string;
  links: MenuItem[];
  cta: NavLink;
  announcement?: Announcement | null;
}) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpenMenu(null);
    setMobile(false);
  }, []);

  useEffect(() => {
    if (openMenu === null && !mobile) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) close();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [openMenu, mobile, close]);

  // Hover opens on desktop; a short delay stops the panel flickering
  // while the pointer travels from the item down into the panel.
  const hoverOpen = (i: number | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (i === null) {
      closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
    } else {
      setOpenMenu(i);
    }
  };

  const active = openMenu !== null ? links[openMenu] : null;

  return (
    <>
      {announcement && (
        <div className="relative z-50 bg-[var(--announce-bg)] text-[14px] text-white">
          <div className="mx-auto flex min-h-11 max-w-[1200px] items-center justify-center gap-3 px-6 py-2 text-center">
            <LaunchpadMark
              size={22}
              animated={false}
              className="hidden shrink-0 sm:block"
            />
            <span className="hidden text-white/40 sm:inline" aria-hidden="true">
              ✦
            </span>
            <span className="font-medium">{announcement.text}</span>
            <span className="hidden text-white/40 sm:inline" aria-hidden="true">
              ✦
            </span>
            <a
              href={announcement.href}
              className="group inline-flex shrink-0 items-center gap-2 font-medium text-accent hover:underline"
            >
              {announcement.linkLabel}
              <ChevronChip />
            </a>
          </div>
        </div>
      )}

      <header
        ref={navRef}
        className="sticky top-0 z-50 border-b border-line bg-[var(--nav-bg)] text-text backdrop-blur-md"
        onMouseLeave={() => hoverOpen(null)}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-6">
          <Link
            href={homeHref}
            className="shrink-0 rounded-lg"
            aria-label={`${name ?? "Martians"} home`}
            onClick={close}
          >
            <Logo name={name} />
          </Link>

          <nav
            aria-label="Main"
            className="hidden flex-1 items-center gap-1 text-[15px] lg:flex"
          >
            {links.map((item, i) =>
              item.columns?.length ? (
                <button
                  key={item.href}
                  type="button"
                  className={cn(
                    "inline-flex h-10 items-center gap-1.5 rounded-full px-3 transition-colors hover:text-accent-heading",
                    openMenu === i && "text-accent-heading",
                  )}
                  aria-expanded={openMenu === i}
                  aria-controls="mega-menu"
                  onMouseEnter={() => hoverOpen(i)}
                  onClick={() => setOpenMenu(openMenu === i ? null : i)}
                >
                  {item.label}
                  <Chevron up={openMenu === i} />
                </button>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex h-10 items-center rounded-full px-3 transition-colors hover:text-accent-heading"
                  onMouseEnter={() => hoverOpen(null)}
                  onClick={close}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <ThemeToggle className="size-10 border-line-strong hover:bg-track" />
            <Link
              href={cta.href}
              onClick={close}
              className={cn(
                buttonStyles.primary,
                buttonStyles.sizeSm,
                "max-sm:hidden",
              )}
            >
              {cta.label}
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong lg:hidden"
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              aria-label={mobile ? "Close menu" : "Open menu"}
              onClick={() => {
                setOpenMenu(null);
                setMobile((v) => !v);
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {mobile ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        {active?.columns?.length ? (
          <div
            id="mega-menu"
            className="menu-in absolute inset-x-0 top-full hidden border-b border-line bg-[var(--menu-bg)] shadow-[0_30px_60px_rgba(0,0,0,0.35)] lg:block"
            onMouseEnter={() => hoverOpen(openMenu)}
          >
            <div className="mx-auto max-w-[1200px] px-6">
              {active.columns.length === 1 ? (
                <MenuColumnView
                  col={active.columns[0]}
                  wide
                  onNavigate={close}
                />
              ) : (
                <div
                  className="-mx-8 grid"
                  style={{
                    gridTemplateColumns: `repeat(${active.columns.length}, minmax(0, 1fr))`,
                  }}
                >
                  {active.columns.map((col, i) => (
                    <MenuColumnView
                      key={col.href + i}
                      col={col}
                      first={i === 0}
                      onNavigate={close}
                    />
                  ))}
                </div>
              )}
            </div>
            {active.more && (
              <div className="border-t border-line">
                <div className="mx-auto max-w-[1200px] px-6 py-3.5">
                  <Link
                    href={active.more.href}
                    onClick={close}
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent-heading hover:underline"
                  >
                    {active.more.label}
                    <ChevronChip />
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* Mobile menu: items with columns open in place */}
        {mobile && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-[var(--menu-bg)] px-6 pb-6 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-line">
              {links.map((item) => (
                <li key={item.href}>
                  {item.columns?.length ? (
                    <details className="group/m">
                      <summary className="flex cursor-pointer items-center justify-between py-4 text-lg font-medium">
                        {item.label}
                        <span className="transition-transform group-open/m:rotate-180">
                          <Chevron />
                        </span>
                      </summary>
                      <ul className="flex flex-col gap-1 pb-4">
                        {item.columns.map((col) => (
                          <li key={col.href + col.title}>
                            <Link
                              href={col.href}
                              onClick={close}
                              className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 hover:bg-track"
                            >
                              <span className="font-medium">{col.title}</span>
                              {col.text && (
                                <span className="line-clamp-2 text-sm text-muted">
                                  {col.text}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                        {item.more && (
                          <li>
                            <Link
                              href={item.more.href}
                              onClick={close}
                              className="block px-3 py-2.5 text-sm font-medium text-accent-heading"
                            >
                              {item.more.label} →
                            </Link>
                          </li>
                        )}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      className="block py-4 text-lg font-medium"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href={cta.href}
              onClick={close}
              className={cn(
                buttonStyles.primary,
                buttonStyles.sizeMd,
                "mt-2 w-full",
              )}
            >
              {cta.label}
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

function Chevron({ up = false }: { up?: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("transition-transform duration-200", up && "rotate-180")}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuArtView({ art }: { art?: MenuArt }) {
  if (!art) return null;
  let inner: React.ReactNode;
  switch (art.kind) {
    case "martians":
      inner = <MartiansMark size={96} />;
      break;
    case "launchpad":
      inner = <LaunchpadMark size={96} />;
      break;
    case "bot":
      inner = <JourneyBot stage={art.stage ?? 1} size={84} />;
      break;
    case "icon":
      inner = (
        <span className="flex size-16 items-center justify-center rounded-2xl bg-white/10 text-white">
          <Icon name={art.name} size={32} />
        </span>
      );
      break;
    case "image":
      return (
        // eslint-disable-next-line @next/next/no-img-element -- admin-provided image URL
        <img
          src={art.src}
          alt=""
          className="h-[150px] w-full rounded-xl object-cover"
        />
      );
  }
  return (
    <div className="panel-art flex h-[150px] items-center justify-center rounded-xl">
      {inner}
    </div>
  );
}

function MenuColumnView({
  col,
  first = false,
  wide = false,
  onNavigate,
}: {
  col: MenuColumn;
  first?: boolean;
  /** Only one column: picture and text on the left, its links on the right. */
  wide?: boolean;
  onNavigate: () => void;
}) {
  const main = (
    <div
      className={cn(
        "flex flex-col gap-3 py-7",
        !wide && "px-8",
        !wide && !first && "border-l border-line",
      )}
    >
      {col.tag && <span className="label-chip">{col.tag}</span>}
      <Link
        href={col.href}
        onClick={onNavigate}
        className="flex flex-col gap-1.5"
      >
        <span className="text-[16px] font-semibold">{col.title}</span>
        {col.text && (
          <span className="line-clamp-2 text-[14px] leading-relaxed text-muted">
            {col.text}
          </span>
        )}
      </Link>
      <Link
        href={col.href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
      >
        <MenuArtView art={col.art} />
      </Link>
      <Link
        href={col.href}
        onClick={onNavigate}
        className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent-heading hover:underline"
      >
        {col.cta}
        <ChevronChip />
      </Link>
      {!wide && col.links && col.links.length > 0 && (
        <MenuLinks
          links={col.links}
          onNavigate={onNavigate}
          className="mt-1 border-t border-line pt-4"
        />
      )}
    </div>
  );
  if (!wide || !col.links?.length)
    return wide ? <div className="max-w-[560px]">{main}</div> : main;
  return (
    <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="pr-10">{main}</div>
      <div className="flex flex-col gap-4 border-l border-line py-7 pl-10">
        <span className="text-[13px] text-muted">Inside {col.title}</span>
        <MenuLinks links={col.links} onNavigate={onNavigate} large />
      </div>
    </div>
  );
}

function MenuLinks({
  links,
  onNavigate,
  className,
  large = false,
}: {
  links: NavLink[];
  onNavigate: () => void;
  className?: string;
  large?: boolean;
}) {
  return (
    <ul
      className={cn(
        "flex flex-col",
        large ? "gap-1" : "gap-2.5 text-[14px]",
        className,
      )}
    >
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            onClick={onNavigate}
            className={cn(
              "hover:text-accent-heading",
              large &&
                "group flex items-center justify-between rounded-xl px-3 py-3 text-[17px] font-medium transition-colors hover:bg-track",
            )}
          >
            {l.label}
            {large && <ChevronChip />}
          </Link>
        </li>
      ))}
    </ul>
  );
}
