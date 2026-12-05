import { describe, expect, it } from "vitest";
import { aboutSchema, applicationSchema, educationSchema, normalizePhone, stepOfField } from "./application";

const valid = {
  fullName: "Mariam Ahmed",
  phone: "010 1234 5678",
  email: "Mariam@Example.com",
  governorate: "Cairo",
  status: "student",
  university: "Cairo University",
  faculty: "Engineering",
  department: "Computer Engineering",
  academicYear: "3",
  fieldOfInterest: "Frontend Development",
  skills: ["HTML", "CSS"],
  motivation: "I want to turn what I study into real work experience.",
  consent: true,
};

describe("phone", () => {
  it.each(["01012345678", "+201112345678", "00201212345678", "015 1234 5678", "201512345678"])("accepts %s", (p) => {
    expect(aboutSchema.shape.phone.safeParse(p).success).toBe(true);
  });
  it.each(["01312345678", "0101234567", "12345", "+44 7700 900123", ""])("rejects %s", (p) => {
    expect(aboutSchema.shape.phone.safeParse(p).success).toBe(false);
  });
  it("normalizes to +20 format", () => {
    expect(normalizePhone("010-1234-5678")).toBe("+201012345678");
    expect(normalizePhone("00201112345678")).toBe("+201112345678");
  });
});

describe("full application", () => {
  it("accepts a valid student and normalizes fields", () => {
    const r = applicationSchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.phone).toBe("+201012345678");
      expect(r.data.email).toBe("mariam@example.com");
    }
  });

  it("requires a last name", () => {
    expect(applicationSchema.safeParse({ ...valid, fullName: "Mariam" }).success).toBe(false);
  });

  it("requires consent", () => {
    const r = applicationSchema.safeParse({ ...valid, consent: false });
    expect(r.success).toBe(false);
  });

  it("requires graduation year for graduates, not academic year", () => {
    const rest: Record<string, unknown> = { ...valid };
    delete rest.academicYear;
    expect(applicationSchema.safeParse({ ...rest, status: "graduate" }).success).toBe(false);
    expect(applicationSchema.safeParse({ ...rest, status: "graduate", graduationYear: "2024" }).success).toBe(true);
    expect(applicationSchema.safeParse({ ...rest, status: "graduate", graduationYear: "1990" }).success).toBe(false);
  });

  it("does not require university fields for 'other' and strips them", () => {
    const r = educationSchema.safeParse({ status: "other", university: "Should be dropped" });
    expect(r.success).toBe(true);
    if (r.success) expect("university" in r.data).toBe(false);
  });

  it("rejects an unknown governorate", () => {
    expect(applicationSchema.safeParse({ ...valid, governorate: "Paris" }).success).toBe(false);
  });

  it("enforces motivation length and skill count", () => {
    expect(applicationSchema.safeParse({ ...valid, motivation: "Too short" }).success).toBe(false);
    expect(applicationSchema.safeParse({ ...valid, skills: [] }).success).toBe(false);
  });
});

describe("stepOfField", () => {
  it("maps fields to their step", () => {
    expect(stepOfField("email")).toBe(0);
    expect(stepOfField("graduationYear")).toBe(1);
    expect(stepOfField("consent")).toBe(2);
  });
});
