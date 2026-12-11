"use client";

import { useState } from "react";
import type { FieldDef, ListDef, SectionDef } from "@/lib/content/sections";
import { saveSection } from "@/lib/admin/actions";
import { AdminForm, inputCls } from "./forms";
import { cn } from "@/components/ui/primitives";

type Value = Record<string, unknown>;
type RowValue = Record<string, unknown> & { visible?: boolean };

/** Edits one page section: show/hide, its fields and its lists. Saved as one JSON value. */
export function SectionEditor({
  def,
  initial,
}: {
  def: SectionDef;
  initial: Value;
}) {
  const [value, setValue] = useState<Value>(initial);
  const set = (name: string, v: unknown) =>
    setValue((cur) => ({ ...cur, [name]: v }));

  return (
    <AdminForm
      action={saveSection}
      submitLabel="Save section"
      className="gap-6"
    >
      <input type="hidden" name="key" value={def.key} />
      <input type="hidden" name="value" value={JSON.stringify(value)} />

      <Switch
        label="Show this section on the site"
        checked={value.visible !== false}
        onChange={(v) => set("visible", v)}
        big
      />

      <fieldset
        disabled={value.visible === false}
        className="flex flex-col gap-6 disabled:opacity-50"
      >
        {def.fields.length > 0 && (
          <div className="grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-2">
            {def.fields.map((f) => (
              <FieldInput
                key={f.name}
                field={f}
                value={value[f.name]}
                onChange={(v) => set(f.name, v)}
              />
            ))}
          </div>
        )}

        {(def.lists ?? []).map((list) => (
          <ListEditor
            key={list.name}
            list={list}
            rows={(value[list.name] as RowValue[]) ?? []}
            defaults={(def.defaults[list.name] as RowValue[]) ?? []}
            onChange={(rows) => set(list.name, rows)}
          />
        ))}
      </fieldset>
    </AdminForm>
  );
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  if (field.type === "toggle") {
    return (
      <div className="md:col-span-2">
        <Switch
          label={field.label}
          checked={value === true}
          onChange={onChange}
        />
      </div>
    );
  }
  return (
    <label
      className={cn(
        "flex flex-col gap-1.5 text-sm font-semibold",
        field.type === "textarea" && "md:col-span-2",
      )}
    >
      {field.label}
      {field.type === "textarea" ? (
        <textarea
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={cn(inputCls, "resize-y leading-relaxed")}
        />
      ) : (
        <input
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}
      {field.hint && (
        <span className="text-xs font-normal text-muted">{field.hint}</span>
      )}
    </label>
  );
}

function ListEditor({
  list,
  rows,
  defaults,
  onChange,
}: {
  list: ListDef;
  rows: RowValue[];
  defaults: RowValue[];
  onChange: (rows: RowValue[]) => void;
}) {
  const update = (i: number, patch: RowValue) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const move = (i: number, d: -1 | 1) => {
    const next = [...rows];
    const [r] = next.splice(i, 1);
    next.splice(i + d, 0, r);
    onChange(next);
  };
  const blank = () => ({
    visible: true,
    ...Object.fromEntries(list.fields.map((f) => [f.name, ""])),
  });

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-lg font-bold">{list.label}</h3>
        {list.fixed && (
          <span className="text-xs text-muted">
            Fixed number of rows: edit or hide them.
          </span>
        )}
      </div>
      {rows.length === 0 && (
        <p className="text-sm text-muted">No rows. Nothing will show here.</p>
      )}
      <ol className="flex flex-col gap-3">
        {rows.map((row, i) => (
          <li
            key={i}
            className={cn(
              "flex flex-col gap-3 rounded-xl border border-line p-4",
              row.visible === false && "opacity-60",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold">
                {list.itemLabel} {i + 1}
                {row.visible === false && (
                  <span className="ml-2 font-normal text-muted">(hidden)</span>
                )}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <Switch
                  label="Show"
                  checked={row.visible !== false}
                  onChange={(v) => update(i, { visible: v })}
                  small
                />
                {!list.fixed && (
                  <>
                    <IconButton
                      label="Move up"
                      disabled={i === 0}
                      onClick={() => move(i, -1)}
                    >
                      ↑
                    </IconButton>
                    <IconButton
                      label="Move down"
                      disabled={i === rows.length - 1}
                      onClick={() => move(i, 1)}
                    >
                      ↓
                    </IconButton>
                    <IconButton
                      label="Remove"
                      onClick={() => onChange(rows.filter((_, j) => j !== i))}
                      danger
                    >
                      ✕
                    </IconButton>
                  </>
                )}
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {list.fields.map((f) => (
                <label
                  key={f.name}
                  className={cn(
                    "flex flex-col gap-1 text-xs font-semibold text-muted",
                    f.type === "textarea" && "md:col-span-2",
                  )}
                >
                  {f.label}
                  {f.type === "textarea" ? (
                    <textarea
                      value={String(row[f.name] ?? "")}
                      onChange={(e) => update(i, { [f.name]: e.target.value })}
                      rows={2}
                      className={cn(inputCls, "resize-y text-text")}
                    />
                  ) : (
                    <input
                      value={String(row[f.name] ?? "")}
                      onChange={(e) => update(i, { [f.name]: e.target.value })}
                      className={cn(inputCls, "text-text")}
                    />
                  )}
                </label>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2">
        {!list.fixed && (
          <button
            type="button"
            onClick={() => onChange([...rows, blank()])}
            className="min-h-[44px] rounded-full border border-line-strong px-4 text-sm font-semibold hover:border-accent"
          >
            + Add {list.itemLabel.toLowerCase()}
          </button>
        )}
        <button
          type="button"
          onClick={() => onChange(defaults.map((d) => ({ ...d })))}
          className="min-h-[44px] rounded-full px-4 text-sm font-semibold text-muted hover:text-text"
        >
          Restore default {list.label.toLowerCase()}
        </button>
      </div>
    </section>
  );
}

function Switch({
  label,
  checked,
  onChange,
  big,
  small,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  big?: boolean;
  small?: boolean;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 font-semibold",
        big
          ? "rounded-2xl border border-line bg-surface p-5 text-base"
          : small
            ? "min-h-9 text-xs"
            : "min-h-[44px] text-sm",
      )}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent",
          small ? "h-5 w-9" : "h-6 w-11",
          checked ? "bg-accent" : "bg-track",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 rounded-full bg-white shadow transition-transform",
            small ? "size-4" : "size-5",
            checked
              ? small
                ? "translate-x-4.5"
                : "translate-x-5.5"
              : "translate-x-0.5",
          )}
        />
      </span>
      {label}
    </label>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex size-9 items-center justify-center rounded-lg border border-line text-sm disabled:opacity-30",
        danger ? "text-error hover:border-error" : "hover:border-accent",
      )}
    >
      {children}
    </button>
  );
}
