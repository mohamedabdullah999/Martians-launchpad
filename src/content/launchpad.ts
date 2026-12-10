/**
 * Fixed copy of the Launchpad page. Programs and FAQ are edited from the
 * admin dashboard (solution_items); this file holds the text that rarely
 * changes. Moving these into the CMS later only means adding a `kind`.
 */

export const nav = [
  { label: "Martians", href: "/" },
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
    text: "Pass the evaluation and join real client projects inside Martians.",
  },
] as const;

export const internshipSteps = [
  { title: "Complete your program", text: "Finish the track and its portfolio projects." },
  { title: "Pass the readiness assessment", text: "A practical task and an interview with our mentors." },
  { title: "Intern inside Martians", text: "Work on real projects for Martians clients, with a team lead." },
  { title: "Get recommended", text: "Strong performers are recommended to large companies." },
] as const;

export const comparison = [
  { label: "Practical, project-based learning", them: "Sometimes", us: "Every track" },
  { label: "Portfolio you can show employers", them: "Rarely", us: "Included" },
  { label: "CV review and mock interviews", them: "No", us: "Included" },
  { label: "Internship on real client projects", them: "No", us: "Earned by evaluation" },
  { label: "Recommendation to large companies", them: "No", us: "For top performers" },
  { label: "A mentor who follows your progress", them: "No", us: "Yes" },
] as const;
