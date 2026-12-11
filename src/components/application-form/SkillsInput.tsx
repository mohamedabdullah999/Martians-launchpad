"use client";

import { useState, type KeyboardEvent } from "react";
import { SKILL_SUGGESTIONS } from "@/lib/data/governorates";
import { cn } from "@/components/ui/primitives";
import type { FieldA11y } from "./Field";

type Props = FieldA11y & {
  value: string[];
  onChange: (skills: string[]) => void;
  onBlur: () => void;
  disabled?: boolean;
  max?: number;
};

/** Chip input: type a skill and press Enter or comma. Backspace removes the last chip. */
export function SkillsInput({
  value,
  onChange,
  onBlur,
  disabled,
  max = 15,
  ...a11y
}: Props) {
  const [draft, setDraft] = useState("");
  const skills = value ?? [];

  const add = (raw: string) => {
    const skill = raw.trim().replace(/,$/, "").slice(0, 40);
    if (!skill || skills.length >= max) return;
    if (skills.some((s) => s.toLowerCase() === skill.toLowerCase())) return;
    onChange([...skills, skill]);
  };
  const remove = (skill: string) => onChange(skills.filter((s) => s !== skill));

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(draft);
      setDraft("");
    } else if (e.key === "Backspace" && !draft && skills.length) {
      remove(skills[skills.length - 1]);
    }
  };

  const suggestions = SKILL_SUGGESTIONS.filter(
    (s) => !skills.some((k) => k.toLowerCase() === s.toLowerCase()),
  ).slice(0, 6);

  return (
    <div className="flex flex-col gap-2.5">
      <div
        className={cn(
          "flex min-h-[52px] flex-wrap items-center gap-2 rounded-xl border-[1.5px] bg-input px-3 py-2.5 transition-[border-color,box-shadow] focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/25",
          a11y["aria-invalid"] ? "border-error" : "border-input-line",
        )}
      >
        <ul className="contents" aria-label="Your skills">
          {skills.map((skill) => (
            <li
              key={skill}
              className="inline-flex items-center gap-1 rounded-full bg-chip py-1 pr-1 pl-3 text-sm font-medium text-chip-text"
            >
              {skill}
              <button
                type="button"
                onClick={() => remove(skill)}
                disabled={disabled}
                className="inline-flex size-6 items-center justify-center rounded-full hover:bg-primary/20"
                aria-label={`Remove ${skill}`}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        <input
          {...a11y}
          type="text"
          value={draft}
          disabled={disabled || skills.length >= max}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => {
            if (draft.trim()) {
              add(draft);
              setDraft("");
            }
            onBlur();
          }}
          placeholder={
            skills.length ? "Add another skill" : "Type a skill and press Enter"
          }
          className="min-w-0 flex-[1_1_160px] bg-transparent px-1 py-1.5 text-base text-text outline-none placeholder:text-muted/80"
          enterKeyHint="enter"
          autoComplete="off"
        />
      </div>
      {suggestions.length > 0 && skills.length < max && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] text-muted">Suggestions:</span>
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              disabled={disabled}
              onClick={() => add(s)}
              className="min-h-8 rounded-full border border-line-strong px-3 text-[13px] font-medium transition-colors hover:border-primary hover:text-primary-text"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
