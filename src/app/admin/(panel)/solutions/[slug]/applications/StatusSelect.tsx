"use client";

import { useState, useTransition } from "react";
import { setApplicationStatus } from "@/lib/admin/actions";
import { cn } from "@/components/ui/primitives";

const options = ["new", "contacted", "accepted", "declined"] as const;
const tone: Record<string, string> = {
  new: "bg-accent-soft",
  contacted: "bg-chip text-chip-text",
  accepted: "bg-success/15 text-success",
  declined: "bg-error/10 text-error",
};

export function StatusSelect({ id, value }: { id: string; value: string }) {
  const [current, setCurrent] = useState(value);
  const [pending, start] = useTransition();
  return (
    <select
      aria-label="Review status"
      value={current}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        setCurrent(next);
        start(() => setApplicationStatus(id, next));
      }}
      className={cn(
        "rounded-full border-0 px-3 py-1.5 text-sm font-semibold capitalize",
        tone[current],
      )}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
