import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives";

export function PageHeader({
  title,
  text,
  actions,
}: {
  title: string;
  text?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-3xl font-bold tracking-[-0.02em]">
          {title}
        </h1>
        {text && <p className="max-w-[720px] text-muted">{text}</p>}
      </div>
      {actions}
    </div>
  );
}

export function Panel({
  title,
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6",
        className,
      )}
    >
      {title && <h2 className="font-display text-xl font-bold">{title}</h2>}
      {children}
    </section>
  );
}

/** A collapsible row in a list; the edit form lives inside. */
export function ItemCard({
  title,
  meta,
  hidden,
  children,
  open,
  editLabel = "Edit",
}: {
  title: string;
  meta?: string;
  hidden?: boolean;
  children: ReactNode;
  open?: boolean;
  editLabel?: string;
}) {
  return (
    <details
      open={open}
      className="group rounded-2xl border border-line bg-surface"
    >
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-3">
        <span className="flex min-w-0 items-center gap-3">
          <span className="truncate font-semibold">{title}</span>
          {hidden && (
            <span className="rounded-full border border-line-strong px-2 py-0.5 text-xs text-muted">
              Hidden
            </span>
          )}
          {meta && <span className="truncate text-sm text-muted">{meta}</span>}
        </span>
        <span className="text-sm font-semibold text-primary-text group-open:hidden">
          {editLabel}
        </span>
        <span className="hidden text-sm font-semibold text-muted group-open:inline">
          Close
        </span>
      </summary>
      <div className="border-t border-line p-5">{children}</div>
    </details>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2">{children}</div>;
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-line-strong p-6 text-center text-muted">
      {children}
    </p>
  );
}

export function DbMissing() {
  return (
    <p className="rounded-2xl border border-line bg-surface p-6 text-muted">
      The database is not connected. Add{" "}
      <code className="font-mono">DATABASE_URL</code> in the Vercel project
      settings, then redeploy.
    </p>
  );
}
