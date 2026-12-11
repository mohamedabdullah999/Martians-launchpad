/**
 * Launchpad page menu. Every text on the page is edited under
 * Dashboard → Pages (src/lib/content/sections.ts holds the defaults);
 * programs and FAQ under Dashboard → Solutions → Launchpad.
 * Links to hidden sections are dropped automatically.
 */
export const nav: { label: string; href: string }[] = [
  { label: "Martians", href: "/" },
  { label: "How it works", href: "#how" },
  { label: "Programs", href: "#programs" },
  { label: "Internships", href: "#internships" },
  { label: "FAQ", href: "#faq" },
];
