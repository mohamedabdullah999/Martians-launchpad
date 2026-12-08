"use client";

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
      className="font-semibold text-primary-text hover:underline"
      aria-label={`Apply for ${program}`}
    >
      Apply for this track{" "}
      <span
        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </a>
  );
}
