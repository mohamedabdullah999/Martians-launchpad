"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Controller,
  useForm,
  type FieldErrors,
  type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ACADEMIC_YEARS,
  GOVERNORATES,
  graduationYears,
} from "@/lib/data/governorates";
import {
  applicationSchema,
  MOTIVATION_MAX,
  MOTIVATION_MIN,
  stepFields,
  stepOfField,
  stepSchemas,
} from "@/lib/validation/application";
import {
  submitApplication,
  type SubmitResult,
} from "@/lib/applications/contract";
import { ArrowIcon, buttonStyles, cn } from "@/components/ui/primitives";
import { SELECT_PROGRAM_EVENT } from "@/components/launchpad/ProgramApplyLink";
import { Field, FieldError, inputClass } from "./Field";
import { SkillsInput } from "./SkillsInput";

type Status = "student" | "graduate" | "other";

export type FormValues = {
  fullName: string;
  phone: string;
  email: string;
  governorate: string;
  status: Status | "";
  university: string;
  faculty: string;
  department: string;
  academicYear: string;
  graduationYear: string;
  background: string;
  fieldOfInterest: string;
  skills: string[];
  motivation: string;
  consent: boolean;
  website: string;
};

const EMPTY: FormValues = {
  fullName: "",
  phone: "",
  email: "",
  governorate: "",
  status: "",
  university: "",
  faculty: "",
  department: "",
  academicYear: "",
  graduationYear: "",
  background: "",
  fieldOfInterest: "",
  skills: [],
  motivation: "",
  consent: false,
  website: "",
};

const STEPS = ["About you", "Your education", "Your goals"] as const;
const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: "student", label: "University student" },
  { value: "graduate", label: "Graduate" },
  { value: "other", label: "Other" },
];
const DRAFT_KEY = "application-draft-v1";

type Phase =
  | { kind: "editing" }
  | { kind: "submitting" }
  | { kind: "success"; email: string }
  | { kind: "error"; code: Exclude<SubmitResult, { ok: true }>["code"] };

export function ApplicationForm({
  fields,
  contact,
}: {
  fields: string[];
  contact: string;
}) {
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  const [phase, setPhase] = useState<Phase>({ kind: "editing" });
  const startedAt = useRef<number>(0);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  // Validate only the current step; the API validates everything again.
  const resolver = useMemo<Resolver<FormValues>>(
    () => async (values, context, options) => {
      const current = stepRef.current;
      if (current === 1 && !values.status) {
        return {
          values: {},
          errors: {
            status: { type: "required", message: "Choose your current status" },
          },
        };
      }
      const run = zodResolver(
        stepSchemas[current] as never,
      ) as unknown as Resolver<FormValues>;
      return run(values, context, options);
    },
    [],
  );

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    setValue,
    setError,
    setFocus,
    getValues,
    getFieldState,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: EMPTY,
    resolver,
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const status = watch("status");
  const motivation = watch("motivation") ?? "";
  const submitting = phase.kind === "submitting";

  // Restore a draft after a refresh, and keep saving it while typing.
  useEffect(() => {
    startedAt.current = Date.now();
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved)
        reset({ ...EMPTY, ...JSON.parse(saved), consent: false, website: "" });
    } catch {
      /* ignore broken or blocked storage */
    }
    const sub = watch((values) => {
      try {
        // Never persist consent or the honeypot.
        const draft = { ...values, consent: undefined, website: undefined };
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch {
        /* storage full or blocked */
      }
    });
    return () => sub.unsubscribe();
  }, [reset, watch]);

  // "Apply for this track" buttons pre-fill the field of interest.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const program = (e as CustomEvent<string>).detail;
      if (program) setValue("fieldOfInterest", program, { shouldDirty: true });
    };
    window.addEventListener(SELECT_PROGRAM_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PROGRAM_EVENT, onSelect);
  }, [setValue]);

  const goTo = (next: number) => {
    stepRef.current = next;
    setStep(next);
    requestAnimationFrame(() => stepHeadingRef.current?.focus());
  };

  const focusField = (first: string | undefined) => {
    if (!first) return;
    if (first === "status") statusRef.current?.querySelector("input")?.focus();
    else setFocus(first as keyof FormValues);
  };

  const onContinue = async () => {
    const valid = await trigger();
    if (valid) goTo(step + 1);
    else
      focusField(
        stepFields[step].find(
          (f) => getFieldState(f as keyof FormValues).invalid,
        ),
      );
  };

  const onInvalid = (errs: FieldErrors<FormValues>) =>
    focusField(stepFields[stepRef.current].find((f) => f in errs));

  const onSubmit = async () => {
    const raw = getValues();
    const parsed = applicationSchema.safeParse(raw);
    if (!parsed.success) {
      // Shouldn't happen after step checks; send the user to the first problem.
      const issue = parsed.error.issues[0];
      const field = String(issue?.path[0] ?? "fullName");
      goTo(stepOfField(field));
      setError(field as keyof FormValues, {
        message: issue?.message ?? "Check this field",
      });
      return;
    }

    setPhase({ kind: "submitting" });
    const result = await submitApplication(parsed.data, {
      website: raw.website,
      elapsedMs: Date.now() - startedAt.current,
    });

    if (result.ok) {
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {}
      setPhase({ kind: "success", email: parsed.data.email });
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    if (result.code === "invalid") {
      const entries = Object.entries(result.errors);
      if (entries.length) {
        const targetStep = Math.min(...entries.map(([f]) => stepOfField(f)));
        entries.forEach(([f, message]) =>
          setError(f as keyof FormValues, { message }),
        );
        setPhase({ kind: "editing" });
        goTo(targetStep);
        return;
      }
    }
    setPhase({ kind: "error", code: result.code });
    requestAnimationFrame(() =>
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  };

  // ---------- Success ----------
  if (phase.kind === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-4 py-6 outline-none"
      >
        <span
          className="flex size-14 items-center justify-center rounded-full bg-accent text-ink"
          aria-hidden="true"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="font-serif text-[28px] font-normal">
          Application received
        </h3>
        <p className="max-w-[480px] leading-relaxed text-muted">
          Thank you. Our team will review your application and contact you by
          phone, WhatsApp or email at{" "}
          <strong className="text-text">{phase.email}</strong>.
        </p>
        <p className="text-sm text-muted">
          Next step: a short call to understand your goals and match you with a
          track.
        </p>
      </div>
    );
  }

  const progress = `${((step + 1) / STEPS.length) * 100}%`;

  return (
    <form
      // Enter on steps 1–2 means "Continue", not "Submit".
      onSubmit={
        step < STEPS.length - 1
          ? (e) => {
              e.preventDefault();
              void onContinue();
            }
          : handleSubmit(onSubmit, onInvalid)
      }
      noValidate
      className="relative flex flex-col gap-7"
    >
      {/* Progress */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3
            ref={stepHeadingRef}
            tabIndex={-1}
            className="text-lg font-bold outline-none"
          >
            <span className="sr-only">Step {step + 1} of 3: </span>
            {STEPS[step]}
          </h3>
          <span className="font-mono text-[13px] text-muted" aria-hidden="true">
            Step {step + 1} of 3
          </span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-track"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300"
            style={{ width: progress }}
          />
        </div>
      </div>

      {/* Server / network errors */}
      <div ref={errorRef} aria-live="polite" className="empty:-mt-7">
        {phase.kind === "error" && (
          <SubmitError code={phase.code} contact={contact} />
        )}
      </div>

      {/* Honeypot: invisible to people and screen readers */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <fieldset disabled={submitting} className="m-0 min-w-0 border-0 p-0">
        <legend className="sr-only">{STEPS[step]}</legend>

        {/* ---------- Step 1 ---------- */}
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="fullName"
              label="Full name"
              error={errors.fullName?.message}
              className="sm:col-span-2"
            >
              {(a) => (
                <input
                  {...a}
                  {...register("fullName")}
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Mariam Ahmed Hassan"
                  className={inputClass}
                />
              )}
            </Field>
            <Field
              id="phone"
              label="Phone number"
              hint="Egyptian mobile, starting with 010, 011, 012 or 015"
              error={errors.phone?.message}
            >
              {(a) => (
                <div className="flex">
                  <span
                    className="flex items-center rounded-l-xl border-[1.5px] border-r-0 border-input-line bg-prefix px-3.5 text-[15px] font-medium text-muted"
                    aria-hidden="true"
                  >
                    +20
                  </span>
                  <input
                    {...a}
                    {...register("phone")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="010 1234 5678"
                    className={cn(inputClass, "rounded-l-none")}
                  />
                </div>
              )}
            </Field>
            <Field
              id="email"
              label="Email address"
              error={errors.email?.message}
            >
              {(a) => (
                <input
                  {...a}
                  {...register("email")}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              )}
            </Field>
            <Field
              id="governorate"
              label="Governorate"
              error={errors.governorate?.message}
              className="sm:col-span-2"
            >
              {(a) => (
                <select
                  {...a}
                  {...register("governorate")}
                  className={inputClass}
                  autoComplete="address-level1"
                >
                  <option value="">Select your governorate</option>
                  {GOVERNORATES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>
        )}

        {/* ---------- Step 2 ---------- */}
        {step === 1 && (
          <div className="flex flex-col gap-6">
            <fieldset
              className="m-0 border-0 p-0"
              aria-describedby={errors.status ? "status-error" : undefined}
            >
              <legend className="mb-3 p-0 text-sm font-semibold">
                Current status
              </legend>
              <div ref={statusRef} className="grid gap-3 sm:grid-cols-3">
                {STATUS_OPTIONS.map((o) => (
                  <label
                    key={o.value}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center gap-3 rounded-[14px] border-[1.5px] px-4 py-3.5 text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/30",
                      status === o.value
                        ? "border-primary bg-chip"
                        : "border-input-line bg-input hover:border-line-strong",
                    )}
                  >
                    <input
                      type="radio"
                      value={o.value}
                      {...register("status")}
                      className="size-[18px] accent-[var(--primary)]"
                    />
                    {o.label}
                  </label>
                ))}
              </div>
              {errors.status?.message && (
                <div className="mt-2">
                  <FieldError id="status-error">
                    {errors.status.message}
                  </FieldError>
                </div>
              )}
            </fieldset>

            {(status === "student" || status === "graduate") && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="university"
                  label="University name"
                  error={errors.university?.message}
                  className="sm:col-span-2"
                >
                  {(a) => (
                    <input
                      {...a}
                      {...register("university")}
                      type="text"
                      placeholder="e.g. Cairo University"
                      className={inputClass}
                    />
                  )}
                </Field>
                <Field
                  id="faculty"
                  label="Faculty"
                  error={errors.faculty?.message}
                >
                  {(a) => (
                    <input
                      {...a}
                      {...register("faculty")}
                      type="text"
                      placeholder="e.g. Engineering"
                      className={inputClass}
                    />
                  )}
                </Field>
                <Field
                  id="department"
                  label="Department"
                  error={errors.department?.message}
                >
                  {(a) => (
                    <input
                      {...a}
                      {...register("department")}
                      type="text"
                      placeholder="e.g. Computer Engineering"
                      className={inputClass}
                    />
                  )}
                </Field>
                {status === "student" ? (
                  <Field
                    id="academicYear"
                    label="Academic year"
                    error={errors.academicYear?.message}
                    className="sm:col-span-2"
                  >
                    {(a) => (
                      <select
                        {...a}
                        {...register("academicYear")}
                        className={inputClass}
                      >
                        <option value="">Select your year</option>
                        {ACADEMIC_YEARS.map((y) => (
                          <option key={y.value} value={y.value}>
                            {y.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                ) : (
                  <Field
                    id="graduationYear"
                    label="Graduation year"
                    error={errors.graduationYear?.message}
                    className="sm:col-span-2"
                  >
                    {(a) => (
                      <select
                        {...a}
                        {...register("graduationYear")}
                        className={inputClass}
                      >
                        <option value="">Select the year</option>
                        {graduationYears().map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                )}
              </div>
            )}

            {status === "other" && (
              <Field
                id="background"
                label="Tell us briefly about your background"
                optional
                error={errors.background?.message}
              >
                {(a) => (
                  <textarea
                    {...a}
                    {...register("background")}
                    rows={4}
                    placeholder="e.g. I work in sales and want to move into data analysis"
                    className={cn(inputClass, "resize-y")}
                  />
                )}
              </Field>
            )}
          </div>
        )}

        {/* ---------- Step 3 ---------- */}
        {step === 2 && (
          <div className="flex flex-col gap-6">
            <Field
              id="fieldOfInterest"
              label="What field are you interested in?"
              error={errors.fieldOfInterest?.message}
            >
              {(a) => (
                <select
                  {...a}
                  {...register("fieldOfInterest")}
                  className={inputClass}
                >
                  <option value="">Select a field</option>
                  {fields.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                  <option value="Other">Other / not sure yet</option>
                </select>
              )}
            </Field>

            <Field
              id="skills"
              label="What are your current skills?"
              hint="Press Enter after each skill. Basic skills count too."
              error={errors.skills?.message ?? errors.skills?.root?.message}
            >
              {(a) => (
                <Controller
                  control={control}
                  name="skills"
                  render={({ field }) => (
                    <SkillsInput
                      {...a}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      disabled={submitting}
                    />
                  )}
                />
              )}
            </Field>

            <Field
              id="motivation"
              label="Why do you want to join our program?"
              error={errors.motivation?.message}
            >
              {(a) => (
                <>
                  <textarea
                    {...a}
                    {...register("motivation")}
                    rows={4}
                    maxLength={MOTIVATION_MAX}
                    placeholder="A few sentences about your goals"
                    className={cn(inputClass, "resize-y")}
                  />
                  <span
                    className={cn(
                      "self-end text-[13px]",
                      motivation.trim().length < MOTIVATION_MIN
                        ? "text-muted"
                        : "text-primary-text",
                    )}
                    aria-live="polite"
                  >
                    {motivation.length} / {MOTIVATION_MAX}
                    {motivation.trim().length < MOTIVATION_MIN &&
                      ` · at least ${MOTIVATION_MIN} characters`}
                  </span>
                </>
              )}
            </Field>

            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
                <input
                  type="checkbox"
                  {...register("consent")}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={
                    errors.consent ? "consent-error" : undefined
                  }
                  className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
                />
                <span>
                  I agree that Martians may use the information I provide to
                  review my application and contact me about it by phone,
                  WhatsApp or email. See our{" "}
                  <a
                    href="/privacy"
                    target="_blank"
                    className="font-semibold text-primary-text underline-offset-2 hover:underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              {errors.consent?.message && (
                <FieldError id="consent-error">
                  {errors.consent.message}
                </FieldError>
              )}
            </div>
          </div>
        )}
      </fieldset>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={submitting}
            className={cn(buttonStyles.ghost, buttonStyles.sizeMd)}
          >
            Back
          </button>
        ) : (
          <p id="form-note" className="text-[13px] text-muted">
            All fields are required unless marked optional.
          </p>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={onContinue}
            className={cn(
              buttonStyles.primary,
              buttonStyles.sizeLg,
              "font-bold",
            )}
          >
            Continue
            <ArrowIcon />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className={cn(
              buttonStyles.primary,
              buttonStyles.sizeLg,
              "font-bold",
            )}
          >
            {submitting ? (
              <>
                <svg
                  className="animate-spin"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeWidth="3"
                  />
                  <path
                    d="M21 12a9 9 0 0 0-9-9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                Submitting…
              </>
            ) : (
              <>
                Submit application
                <ArrowIcon />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}

function SubmitError({
  code,
  contact,
}: {
  code: Exclude<SubmitResult, { ok: true }>["code"];
  contact: string;
}) {
  const content =
    code === "not_configured"
      ? {
          title: "Online applications open soon",
          body: `Your answers were not sent, because our application system is not connected yet. They are saved on this page. Please contact us at ${contact} and we will help you apply.`,
        }
      : code === "rate_limited"
        ? {
            title: "Too many attempts",
            body: "Please wait a few minutes and try again. Your answers are saved on this page.",
          }
        : code === "network_error"
          ? {
              title: "You seem to be offline",
              body: "Check your connection and press Submit again. Your answers are saved on this page.",
            }
          : {
              title: "We couldn't send your application",
              body: `Something went wrong on our side. Your answers are saved on this page; please try again, or contact us at ${contact}.`,
            };

  return (
    <div
      role="alert"
      className="flex gap-3 rounded-[14px] border border-error/40 bg-error/10 p-4 text-sm leading-relaxed"
    >
      <svg
        className="mt-0.5 shrink-0 text-error"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 16.5v.5" />
      </svg>
      <div>
        <p className="font-semibold">{content.title}</p>
        <p className="text-muted">{content.body}</p>
      </div>
    </div>
  );
}
