import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { requireAdmin } from "@/lib/admin/guard";
import { logout } from "@/lib/admin/actions";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · Martians admin" },
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/settings", label: "Site settings" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/solutions", label: "Solutions" },
  { href: "/admin/partners", label: "Partners" },
  { href: "/admin/media", label: "Media" },
];

async function Guard({ children }: { children: ReactNode }) {
  await requireAdmin();
  return children;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg-alt md:flex-row">
      <aside className="flex shrink-0 flex-col gap-6 border-b border-line bg-surface p-5 md:sticky md:top-0 md:h-dvh md:w-64 md:border-r md:border-b-0">
        <div className="flex items-center justify-between gap-3">
          <Link href="/admin" className="rounded-lg">
            <Logo size={28} />
          </Link>
          <ThemeToggle className="border-line-strong hover:bg-track" />
        </div>
        <nav
          aria-label="Admin"
          className="flex gap-1 overflow-x-auto md:flex-col"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium whitespace-nowrap text-muted transition-colors hover:bg-bg-alt hover:text-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto hidden flex-col gap-2 md:flex">
          <Link
            href="/"
            target="_blank"
            className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-primary-text hover:bg-bg-alt"
          >
            View site ↗
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-muted hover:bg-bg-alt hover:text-text"
            >
              Log out
            </button>
          </form>
        </div>
      </aside>
      <main
        id="main"
        className="flex min-w-0 flex-1 flex-col gap-8 p-5 md:p-10"
      >
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <Guard>{children}</Guard>
        </Suspense>
      </main>
    </div>
  );
}
