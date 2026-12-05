/**
 * Editable page content. Programs, FAQ and partners are placeholders
 * until the real ones are confirmed. Change them here only.
 */

export const nav = [
  { label: "How it works", href: "#how" },
  { label: "Programs", href: "#programs" },
  { label: "Internships", href: "#internships" },
  { label: "FAQ", href: "#faq" },
] as const;

export const journey = [
  {
    title: "Learn",
    text: "Join a structured program built around the skills companies actually hire for.",
  },
  {
    title: "Build Skills",
    text: "Work on hands-on projects and assignments that become your portfolio.",
  },
  {
    title: "Get Prepared",
    text: "CV review, mock interviews and workplace skills, so you are ready on day one.",
  },
  {
    title: "Internship",
    text: "Qualified students are introduced to our partner companies for internship opportunities.",
  },
] as const;

export type Program = {
  code: string;
  name: string;
  level: string;
  description: string;
  skills: string[];
  /** Shown until real durations are confirmed. */
  duration: string;
};

/** Sample tracks: replace with the final programs. */
export const programsAreSamples = true;

export const programs: Program[] = [
  {
    code: "FE",
    name: "Frontend Development",
    level: "Beginner",
    description: "Build responsive websites and web apps with modern tools.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    duration: "Duration TBA",
  },
  {
    code: "DA",
    name: "Data Analysis",
    level: "Beginner",
    description: "Turn raw data into clear answers and reports.",
    skills: ["Excel", "SQL", "Power BI", "Python"],
    duration: "Duration TBA",
  },
  {
    code: "UX",
    name: "UI/UX Design",
    level: "Beginner",
    description: "Design usable digital products from research to prototype.",
    skills: ["Research", "Figma", "Prototyping"],
    duration: "Duration TBA",
  },
  {
    code: "DM",
    name: "Digital Marketing",
    level: "Beginner",
    description: "Plan campaigns, create content and measure results.",
    skills: ["Content", "Ads", "Analytics"],
    duration: "Duration TBA",
  },
  {
    code: "BE",
    name: "Backend Development",
    level: "Intermediate",
    description: "Build APIs and databases that power real products.",
    skills: ["APIs", "Databases", "Auth"],
    duration: "Duration TBA",
  },
  {
    code: "CS",
    name: "Career Essentials",
    level: "All levels",
    description: "Communication, teamwork and interview skills for any field.",
    skills: ["CV", "Interviews", "English"],
    duration: "Duration TBA",
  },
];

export const internshipSteps = [
  { title: "Complete your program", text: "Finish the track and its portfolio projects." },
  { title: "Pass the readiness assessment", text: "A practical task and an interview with our mentors." },
  { title: "Get matched", text: "We introduce you to partners that fit your field." },
  { title: "Interview with the company", text: "The partner company runs its own selection." },
] as const;

export const comparison = [
  { label: "Practical, project-based learning", them: "Sometimes", us: "Every track" },
  { label: "Portfolio you can show employers", them: "Rarely", us: "Included" },
  { label: "CV review and mock interviews", them: "No", us: "Included" },
  { label: "Introductions to partner companies", them: "No", us: "For qualified students" },
  { label: "A mentor who follows your progress", them: "No", us: "Yes" },
] as const;

export type Partner = { name: string; logo: string; href?: string };

/**
 * Confirmed partners only. While this list has fewer than 3 entries the
 * section shows placeholder slots in development and is hidden in production.
 */
export const partners: Partner[] = [];

export const faqs = [
  {
    q: "Do you guarantee an internship?",
    a: "No. We prepare you and introduce qualified students to our partner companies. Each company runs its own selection and makes the final decision.",
  },
  {
    q: "Who can apply?",
    a: "University students, recent graduates, and anyone serious about building practical skills for the job market.",
  },
  { q: "How much does it cost?", a: "[Pricing to be confirmed.] We will share the details when we contact you." },
  { q: "Is it online or in person?", a: "[Format to be confirmed per program.]" },
  { q: "How much time do I need each week?", a: "[Weekly hours to be confirmed per program.]" },
  {
    q: "What happens after I apply?",
    a: "Our team reviews your application and contacts you by phone, WhatsApp or email to discuss the next steps.",
  },
] as const;
