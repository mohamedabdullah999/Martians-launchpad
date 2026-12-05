import { z } from "zod";
import { ACADEMIC_YEARS, FIRST_GRADUATION_YEAR, GOVERNORATES } from "@/lib/data/governorates";

/**
 * One schema for browser and server.
 * The form validates step by step; the API route validates the whole thing.
 */

const required = (label: string) => `Enter your ${label}`;

const text = (label: string, max = 120) =>
  z
    .string({ error: required(label) })
    .trim()
    .min(2, { error: required(label) })
    .max(max, { error: `Keep this under ${max} characters` });

/** Egyptian mobile: 010 / 011 / 012 / 015 + 8 digits, with or without +20. */
export const EGYPT_MOBILE = /^(?:\+20|0020|20)?0?1[0125]\d{8}$/;

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/[\s\-().]/g, "");
  const m = digits.match(/1[0125]\d{8}$/);
  return m ? `+20${m[0]}` : digits;
}

// ---------- Step 1: About you ----------
export const aboutSchema = z.object({
  fullName: z
    .string({ error: "Enter your full name" })
    .trim()
    .min(3, { error: "Enter your full name" })
    .max(80, { error: "Keep your name under 80 characters" })
    .refine((v) => v.split(/\s+/).length >= 2, { error: "Enter your first and last name" }),
  phone: z
    .string({ error: "Enter your phone number" })
    .trim()
    .refine((v) => EGYPT_MOBILE.test(v.replace(/[\s\-().]/g, "")), {
      error: "Enter an Egyptian mobile number, e.g. 01012345678",
    })
    .transform(normalizePhone),
  email: z
    .string({ error: "Enter your email address" })
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Enter an email like name@example.com" }).max(254)),
  governorate: z.enum(GOVERNORATES, { error: "Choose your governorate" }),
});

// ---------- Step 2: Education ----------
const academicYearValues = ACADEMIC_YEARS.map((y) => y.value) as [string, ...string[]];

const universityFields = {
  university: text("university name"),
  faculty: text("faculty"),
  department: text("department"),
};

export const educationSchema = z.discriminatedUnion(
  "status",
  [
    z.object({
      status: z.literal("student"),
      ...universityFields,
      academicYear: z.enum(academicYearValues, { error: "Choose your academic year" }),
    }),
    z.object({
      status: z.literal("graduate"),
      ...universityFields,
      graduationYear: z
        .string({ error: "Choose your graduation year" })
        .regex(/^\d{4}$/, { error: "Choose your graduation year" })
        .refine((v) => {
          const y = Number(v);
          return y >= FIRST_GRADUATION_YEAR && y <= new Date().getFullYear();
        }, { error: "Choose your graduation year" }),
    }),
    z.object({
      status: z.literal("other"),
      background: z.string().trim().max(500, { error: "Keep this under 500 characters" }).optional().default(""),
    }),
  ],
  { error: "Choose your current status" },
);

// ---------- Step 3: Goals ----------
export const goalsSchema = z.object({
  fieldOfInterest: z
    .string({ error: "Choose the field you are interested in" })
    .trim()
    .min(1, { error: "Choose the field you are interested in" })
    .max(80),
  skills: z
    .array(z.string().trim().min(1).max(40, { error: "Keep each skill under 40 characters" }), {
      error: "Add at least one skill",
    })
    .min(1, { error: "Add at least one skill, even a basic one" })
    .max(15, { error: "Add up to 15 skills" }),
  motivation: z
    .string({ error: "Tell us why you want to join" })
    .trim()
    .min(30, { error: "Write at least 30 characters so we can understand your goals" })
    .max(600, { error: "Keep this under 600 characters" }),
  consent: z.literal(true, { error: "Please agree so we can review your application and contact you" }),
});

export const applicationSchema = aboutSchema.and(educationSchema).and(goalsSchema);

export type ApplicationInput = z.input<typeof applicationSchema>;
export type Application = z.output<typeof applicationSchema>;

export const stepSchemas = [aboutSchema, educationSchema, goalsSchema] as const;

/** Field names per step, used to focus the first invalid field and to route server errors. */
export const stepFields = [
  ["fullName", "phone", "email", "governorate"],
  ["status", "university", "faculty", "department", "academicYear", "graduationYear", "background"],
  ["fieldOfInterest", "skills", "motivation", "consent"],
] as const;

export function stepOfField(field: string): number {
  const i = stepFields.findIndex((fields) => (fields as readonly string[]).includes(field));
  return i === -1 ? 0 : i;
}

export const MOTIVATION_MAX = 600;
export const MOTIVATION_MIN = 30;
