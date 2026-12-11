"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import type { ActionResult } from "@/lib/admin/actions";
import { buttonStyles, cn } from "@/components/ui/primitives";

export const inputCls =
  "w-full rounded-xl border border-input-line bg-surface px-3.5 py-2.5 text-[15px] outline-none transition-[border-color,box-shadow] focus:border-[var(--primary-text)] focus:shadow-[0_0_0_3px_var(--focus-ring,rgba(42,47,191,0.25))]";

type Action = (state: ActionResult, form: FormData) => Promise<ActionResult>;
type Stamped = (NonNullable<ActionResult> & { at: number }) | null;

/** A form bound to a server action, with pending state and a result message. */
export function AdminForm({
  action,
  children,
  submitLabel = "Save",
  resetOnSuccess = false,
  className,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  resetOnSuccess?: boolean;
  className?: string;
}) {
  // Stamp each result so the same message twice still counts as new.
  const [state, formAction, pending] = useActionState(
    async (prev: Stamped, form: FormData): Promise<Stamped> => {
      const result = await action(prev, form);
      return result ? { ...result, at: Date.now() } : null;
    },
    null,
  );
  const [dismissedAt, setDismissedAt] = useState(0);
  const shown = state && state.at !== dismissedAt ? state : null;
  // A new key after a successful "add" clears the form.
  const key = resetOnSuccess && state?.ok ? state.at : 0;

  useEffect(() => {
    if (!state) return;
    const t = setTimeout(
      () => setDismissedAt(state.at),
      state.ok ? 2500 : 8000,
    );
    return () => clearTimeout(t);
  }, [state]);

  return (
    <form
      key={key}
      // Submitted by hand (not the `action` prop) so React does not clear the
      // fields when the server rejects the input.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className={cn("flex flex-col gap-4", className)}
    >
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton label={submitLabel} pending={pending} />
        <span
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm font-medium",
            shown?.ok ? "text-success" : "text-error",
          )}
        >
          {shown?.message}
        </span>
      </div>
    </form>
  );
}

function SubmitButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(buttonStyles.primary, buttonStyles.sizeSm)}
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

/** Two-step delete: first click asks, second click deletes. No browser dialog. */
export function DeleteButton({
  onDelete,
  label = "Delete",
}: {
  onDelete: () => Promise<void>;
  label?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [pending, start] = useTransition();
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => (armed ? start(() => onDelete()) : setArmed(true))}
      className={cn(
        "min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors",
        armed
          ? "border-error bg-error text-white"
          : "border-line-strong text-error hover:border-error",
      )}
    >
      {pending ? "Deleting…" : armed ? "Click again to delete" : label}
    </button>
  );
}

export function Field({
  label,
  name,
  hint,
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  children?: ReactNode;
}) {
  return (
    <label
      className="flex flex-col gap-1.5 text-sm font-semibold"
      htmlFor={name}
    >
      {label}
      {children}
      {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function Text({
  label,
  name,
  defaultValue,
  hint,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  hint?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  const id = `${name}-${useId()}`;
  return (
    <label className="flex flex-col gap-1.5 text-sm font-semibold" htmlFor={id}>
      {label}
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className={inputCls}
      />
      {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  rows = 3,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  hint?: string;
}) {
  const id = `${name}-${useId()}`;
  return (
    <label className="flex flex-col gap-1.5 text-sm font-semibold" htmlFor={id}>
      {label}
      <textarea
        id={id}
        name={name}
        defaultValue={defaultValue}
        rows={rows}
        className={cn(inputCls, "resize-y leading-relaxed")}
      />
      {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function Select({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: { value: string; label: string }[];
}) {
  const id = `${name}-${useId()}`;
  return (
    <label className="flex flex-col gap-1.5 text-sm font-semibold" htmlFor={id}>
      {label}
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        className={inputCls}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Toggle({
  label,
  name,
  defaultChecked = true,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-semibold">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="size-5 accent-[var(--primary)]"
      />
      {label}
    </label>
  );
}

/** Image: paste a link, or upload a file when uploads are set up. Shows a preview. */
export function ImageInput({
  label,
  name,
  defaultValue = "",
  uploads,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  uploads: boolean;
}) {
  const id = `${name}-${useId()}`;
  const [preview, setPreview] = useState(defaultValue);
  return (
    <div className="flex flex-col gap-1.5 text-sm font-semibold">
      <label htmlFor={id}>{label}</label>
      <div className="flex flex-wrap items-center gap-3">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- preview of an admin URL or local file
          <img
            src={preview}
            alt=""
            className="size-16 rounded-xl border border-line bg-white object-contain"
          />
        ) : (
          <span className="flex size-16 items-center justify-center rounded-xl border border-dashed border-line-strong text-xs font-normal text-muted">
            None
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input
            id={id}
            name={name}
            type="url"
            defaultValue={defaultValue}
            placeholder="https://…"
            onChange={(e) => setPreview(e.target.value)}
            className={inputCls}
          />
          {uploads ? (
            <input
              name={`${name}File`}
              type="file"
              accept="image/*"
              aria-label={`Upload ${label}`}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPreview(URL.createObjectURL(f));
              }}
              className="text-sm font-normal file:mr-3 file:rounded-full file:border-0 file:bg-chip file:px-4 file:py-2 file:font-semibold file:text-chip-text"
            />
          ) : (
            <span className="text-xs font-normal text-muted">
              Paste an image link. File upload turns on once storage is
              connected.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
