"use client";

import { useEffect, useRef, useState } from "react";
import { NetworkCanvas } from "./NetworkCanvas";

/**
 * One continuous network background that starts at the element with
 * `startId` (the application section) and runs to the bottom of its parent
 * (past the footer). Sections keep their own solid background, so nothing
 * flashes before this measures; their content sits above it with `relative`.
 */
export function SpaceBackdrop({ startId }: { startId: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState<number | null>(null);

  useEffect(() => {
    const backdrop = ref.current;
    const parent = backdrop?.parentElement;
    const start = document.getElementById(startId);
    if (!backdrop || !parent || !start) return;

    const measure = () => {
      const offset =
        start.getBoundingClientRect().top - parent.getBoundingClientRect().top;
      setTop(Math.max(0, Math.round(offset)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    ro.observe(start);
    return () => ro.disconnect();
  }, [startId]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden"
      style={{ top: top ?? 0, visibility: top === null ? "hidden" : "visible" }}
    >
      {top !== null && <NetworkCanvas />}
    </div>
  );
}
