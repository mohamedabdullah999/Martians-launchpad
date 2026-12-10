/**
 * Brand configuration.
 * Martians is the parent company and the main site. Each solution (Launchpad
 * first) is a page of this site under /solutions/<slug>, sharing one identity
 * and one domain. Contact details and social links are edited from the admin
 * dashboard (settings), not here.
 */
export const martians = {
  name: "Martians",
  description:
    "Martians builds digital products and IT solutions for companies, and prepares new talent through solutions like Launchpad.",
} as const;

export const launchpad = {
  slug: "launchpad",
  name: "Martians Launchpad",
  slogan: "From Learn to Earn",
  description:
    "Technical courses, career preparation and an evaluated internship on real Martians client projects. Strong performers are recommended to large companies.",
  href: "/solutions/launchpad",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
