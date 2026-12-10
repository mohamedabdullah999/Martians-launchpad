"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { buttonStyles, cn } from "@/components/ui/primitives";

export type NavLink = { label: string; href: string };

/** Shared header for the Martians site and every solution page. */
export function Header({
  name,
  homeHref = "/",
  links,
  cta,
}: {
  name?: string;
  homeHref?: string;
  links: NavLink[];
  cta: NavLink;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-200",
        solid
          ? "bg-[var(--header-scrolled)] text-[var(--header-scrolled-text)] shadow-[0_1px_0_var(--line)] backdrop-blur-md"
          : "bg-transparent text-white",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6">
        <Link href={homeHref} className="rounded-lg" aria-label={`${name ?? "Martians"} home`}>
          <Logo name={name} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="opacity-90 transition-opacity hover:opacity-100">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle
            className={solid ? "border-line-strong hover:bg-track" : "border-white/25 bg-white/5 hover:bg-white/15"}
          />
          <Link href={cta.href} className={cn(buttonStyles.primary, buttonStyles.sizeSm, "whitespace-nowrap max-sm:hidden")}>
            {cta.label}
          </Link>
          <button
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border md:hidden",
              solid ? "border-line-strong" : "border-white/25",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line px-6 pb-6 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3.5 text-lg font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={cta.href} onClick={() => setOpen(false)} className={cn(buttonStyles.primary, buttonStyles.sizeMd, "w-full")}>
            {cta.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
