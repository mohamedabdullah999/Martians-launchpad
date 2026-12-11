"use client";

import { ChevronChip } from "@/components/ui/primitives";

export const SELECT_PROGRAM_EVENT = "select-program";

/** Scrolls to the form and pre-fills "field of interest" without reloading the page. */
export function ProgramApplyLink({ program }: { program: string }) {
  return (
    <a
      href="#apply"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent(SELECT_PROGRAM_EVENT, { detail: program }),
        )
      }
      className="group inline-flex items-center gap-2 font-medium text-accent-heading hover:underline"
      aria-label={`Apply for ${program}`}
    >
      Apply for this track
      <ChevronChip />
    </a>
  );
}
