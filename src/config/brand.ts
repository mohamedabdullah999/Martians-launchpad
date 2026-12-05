/**
 * Brand configuration.
 * The company name is not decided yet: change `name` here and every
 * page, metadata tag and email picks it up.
 */
export const brand = {
  name: "[Brand]",
  slogan: "From Learn to Earn",
  description:
    "Practical courses, real job preparation, and access to internship opportunities with our partner companies. One clear path from studying to working.",
  contact: {
    phone: "[PHONE / WHATSAPP]",
    /** Digits only with country code, e.g. "201012345678". Empty = hide WhatsApp links. */
    whatsapp: "",
    email: "[EMAIL]",
    address: "[ADDRESS], Egypt",
  },
  social: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "TikTok", href: "#" },
  ],
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
