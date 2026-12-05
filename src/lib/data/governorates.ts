/** All 27 governorates of Egypt, in English. */
export const GOVERNORATES = [
  "Cairo",
  "Giza",
  "Alexandria",
  "Qalyubia",
  "Sharqia",
  "Dakahlia",
  "Gharbia",
  "Monufia",
  "Beheira",
  "Kafr El Sheikh",
  "Damietta",
  "Port Said",
  "Ismailia",
  "Suez",
  "North Sinai",
  "South Sinai",
  "Faiyum",
  "Beni Suef",
  "Minya",
  "Asyut",
  "Sohag",
  "Qena",
  "Luxor",
  "Aswan",
  "Red Sea",
  "New Valley",
  "Matrouh",
] as const;

export type Governorate = (typeof GOVERNORATES)[number];

export const ACADEMIC_YEARS = [
  { value: "preparatory", label: "Preparatory year" },
  { value: "1", label: "1st year" },
  { value: "2", label: "2nd year" },
  { value: "3", label: "3rd year" },
  { value: "4", label: "4th year" },
  { value: "5", label: "5th year" },
  { value: "6", label: "6th year" },
  { value: "7", label: "7th year" },
] as const;

export const FIRST_GRADUATION_YEAR = 2000;

export function graduationYears(now = new Date()): string[] {
  const years: string[] = [];
  for (let y = now.getFullYear(); y >= FIRST_GRADUATION_YEAR; y--) years.push(String(y));
  return years;
}

export const SKILL_SUGGESTIONS = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "Excel",
  "SQL",
  "Figma",
  "Communication",
  "English",
  "Problem solving",
] as const;
