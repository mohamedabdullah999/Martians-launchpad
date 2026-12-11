/**
 * Page sections: every fixed block of the Martians home and the Launchpad page.
 *
 * Each section has a `visible` switch, text fields, and optional lists whose
 * rows each have their own `visible` switch. The admin edits them under
 * Dashboard → Pages; until then the defaults below are shown.
 *
 * Stored in the `settings` table under the key `section:<key>` (JSON).
 * To add an editable block: add an entry here, then read it in the component
 * with getSection("<key>"). The admin form is generated from `fields`/`lists`.
 */

export type FieldType = "text" | "textarea" | "toggle";
export type FieldDef = { name: string; label: string; type: FieldType; hint?: string };
export type ListDef = {
  name: string;
  label: string;
  itemLabel: string;
  titleField: string;
  fields: FieldDef[];
  /** Fixed number of rows (e.g. the 4 journey stages): rows can be hidden or edited, not added or removed. */
  fixed?: boolean;
};
export type SectionDef = {
  key: string;
  page: PageKey;
  label: string;
  description?: string;
  fields: FieldDef[];
  lists?: ListDef[];
  defaults: Record<string, unknown> & { visible: boolean };
};

export type PageKey = "martians" | "launchpad";
export const pages: Record<PageKey, { label: string; href: string }> = {
  martians: { label: "Martians home page", href: "/" },
  launchpad: { label: "Launchpad page", href: "/solutions/launchpad" },
};

const t = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: "text", hint });
const ta = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: "textarea", hint });
const tg = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: "toggle", hint });

/** Rows in a list: every row gets `visible: true` by default. */
const rows = <T extends Record<string, string>>(items: T[]) => items.map((i) => ({ visible: true, ...i }));

const heading = [t("eyebrow", "Small label above the title"), t("title", "Title")];

const defs = {
  /* ---------------- Martians site (header, inner pages) ---------------- */
  "martians.header": {
    page: "martians",
    label: "Menu and header button",
    description: "Used on every Martians page (home, services, partners, solutions, media).",
    fields: [t("ctaLabel", "Header button"), tg("showAnnouncement", "Show the announcement bar at the very top"), t("announcement", "Announcement text"), t("announcementLink", "Announcement link text"), t("announcementHref", "Announcement link address")],
    lists: [{ name: "links", label: "Menu links", itemLabel: "Link", titleField: "label", fixed: true, fields: [t("label", "Text")] }],
    defaults: {
      visible: true,
      ctaLabel: "Talk to us",
      showAnnouncement: true,
      announcement: "Martians Launchpad is open: courses, career preparation and internships on real projects.",
      announcementLink: "Apply now",
      announcementHref: "/solutions/launchpad#apply",
      links: rows([{ label: "Services" }, { label: "Solutions" }, { label: "Partners" }, { label: "Media" }]),
    },
  },
  "martians.pages": {
    page: "martians",
    label: "Inner page titles",
    description: "Titles of the Services, Partners, Solutions and Media pages, and the contact box on each service page.",
    fields: [
      t("servicesTitle", "Services page title"),
      t("partnersTitle", "Partners page title"),
      t("solutionsTitle", "Solutions page title"),
      t("mediaTitle", "Media page title"),
      t("mediaEmpty", "Media page, when empty"),
      t("serviceBoxTitle", "Service page: contact box title"),
      t("serviceBoxText", "Service page: contact box text"),
      t("serviceBoxButton", "Service page: contact box button"),
      t("solutionLabel", "Solution pages: small label above the name"),
      t("solutionFeatures", "Solution pages: features title (before the name)"),
      t("solutionFeaturesLabel", "Solution pages: small label above the features"),
      t("otherServices", "Service page: “other services” title"),
    ],
    defaults: {
      visible: true,
      servicesTitle: "What we do for companies",
      partnersTitle: "Companies we work with",
      solutionsTitle: "Products we run under the Martians name",
      mediaTitle: "News, photos and videos from Martians",
      mediaEmpty: "Nothing here yet. Check back soon.",
      serviceBoxTitle: "Need this for your company?",
      serviceBoxText: "Tell us about your project and we will get back to you.",
      serviceBoxButton: "Talk to us",
      solutionLabel: "A Martians solution",
      solutionFeatures: "Inside",
      solutionFeaturesLabel: "What you get",
      otherServices: "Other services",
    },
  },

  /* ---------------- Martians home ---------------- */
  "martians.hero": {
    page: "martians",
    label: "Hero",
    fields: [
      t("eyebrow", "Small label above the title"),
      t("title", "Title, first line"),
      t("highlight", "Title, orange line"),
      ta("text", "Intro text"),
      t("primaryCta", "Main button"),
      t("secondaryCta", "Second button"),
      tg("showMissionCard", "Show the large robot illustration"),
    ],
    lists: [{ name: "points", label: "Check points under the text", itemLabel: "Point", titleField: "text", fields: [t("text", "Text")] }],
    defaults: {
      visible: true,
      eyebrow: "Martians · Tech solutions",
      title: "We build technology,",
      highlight: "and the talent behind it",
      text: "[Placeholder] Martians builds digital products for companies and prepares new talent to work on them. Edit this text from the admin dashboard.",
      primaryCta: "Explore our solutions",
      secondaryCta: "Talk to us",
      showMissionCard: true,
      points: rows([{ text: "Software for companies" }, { text: "Talent trained on real work" }, { text: "One team, one standard" }]),
    },
  },
  "martians.about": {
    page: "martians",
    label: "About",
    fields: [...heading, ta("text", "Text")],
    lists: [{ name: "missions", label: "Highlight cards", itemLabel: "Card", titleField: "title", fields: [t("title", "Title"), ta("text", "Text")] }],
    defaults: {
      visible: true,
      eyebrow: "About Martians",
      title: "One company, two missions",
      text: "[Placeholder] We deliver software and IT solutions for our clients, and through our solutions like Launchpad we train students and graduates on real client work. Replace this with the company story.",
      missions: rows([
        { title: "Build", text: "Software and IT solutions for companies, delivered by a hands-on team." },
        { title: "Grow", text: "Solutions like Launchpad that train new talent on our real client work." },
      ]),
    },
  },
  "martians.services": {
    page: "martians",
    label: "Services section",
    description: "The services themselves are edited under Services.",
    fields: [...heading, t("allLabel", "“All services” link")],
    defaults: { visible: true, eyebrow: "Services", title: "What we do for companies", allLabel: "All services →" },
  },
  "martians.solutions": {
    page: "martians",
    label: "Solutions section",
    description: "The solutions themselves are edited under Solutions.",
    fields: [...heading, t("text", "Line under the title")],
    defaults: {
      visible: true,
      eyebrow: "Solutions",
      title: "Products we run under the Martians name",
      text: "Each solution has its own page on this site.",
    },
  },
  "martians.partners": {
    page: "martians",
    label: "Partners section",
    description: "The partners themselves are edited under Partners.",
    fields: [...heading, tg("showBecome", "Show “Become a partner” button"), t("becomeLabel", "Button text"), t("emptyText", "Text when there are no partners yet")],
    defaults: {
      visible: true,
      eyebrow: "Partners",
      title: "Companies we work with",
      showBecome: true,
      becomeLabel: "Become a partner",
      emptyText: "Our first partner companies will appear here soon.",
    },
  },
  "martians.media": {
    page: "martians",
    label: "Media section",
    description: "Shows the 3 newest posts from Media. Hidden automatically when there are none.",
    fields: [...heading, t("allLabel", "“See all” link")],
    defaults: { visible: true, eyebrow: "Media", title: "Latest from Martians", allLabel: "See all media →" },
  },
  "martians.contact": {
    page: "martians",
    label: "Contact",
    description: "Phone, email, address and WhatsApp come from Site settings.",
    fields: [t("eyebrow", "Small label"), t("title", "Title"), ta("text", "Text"), t("emailLabel", "Email button"), t("whatsappLabel", "WhatsApp button")],
    defaults: {
      visible: true,
      eyebrow: "Contact",
      title: "Let's talk about your project",
      text: "Tell us what you need. We usually reply within one working day.",
      emailLabel: "Email us",
      whatsappLabel: "WhatsApp",
    },
  },

  /* ---------------- Launchpad page ---------------- */
  "launchpad.header": {
    page: "launchpad",
    label: "Menu and header button",
    description: "Links to hidden sections disappear by themselves.",
    fields: [t("applyLabel", "Header button"), tg("showAnnouncement", "Show the announcement bar at the very top"), t("announcement", "Announcement text"), t("announcementLink", "Announcement link text"), t("announcementHref", "Announcement link address")],
    lists: [{ name: "links", label: "Menu links", itemLabel: "Link", titleField: "label", fixed: true, fields: [t("label", "Text")] }],
    defaults: {
      visible: true,
      applyLabel: "Apply now",
      showAnnouncement: true,
      announcement: "Applications for the first Launchpad cohort are open.",
      announcementLink: "Apply now",
      announcementHref: "#apply",
      links: rows([{ label: "Martians" }, { label: "How it works" }, { label: "Programs" }, { label: "Internships" }, { label: "FAQ" }]),
    },
  },
  "launchpad.hero": {
    page: "launchpad",
    label: "Hero",
    fields: [
      tg("showBadge", "Show the badge"),
      t("badge", "Badge text"),
      t("line1", "Title, first words", "Shown before the light blue word."),
      t("word1", "Blue word"),
      t("line2", "Title, words before the orange word"),
      t("word2", "Orange word"),
      ta("text", "Intro text"),
      t("primaryCta", "Main button"),
      t("secondaryCta", "Second button"),
      tg("showCard", "Show the large Launchpad illustration"),
    ],
    lists: [
      { name: "pillars", label: "Check points under the text", itemLabel: "Point", titleField: "text", fields: [t("text", "Text")] },
    ],
    defaults: {
      visible: true,
      showBadge: true,
      badge: "Applications open",
      line1: "From",
      word1: "Learn",
      line2: "to",
      word2: "Earn",
      text: "Technical courses, real career preparation, then an internship inside Martians on real client projects. Prove yourself there, and we recommend you to large companies.",
      primaryCta: "Start Your Journey",
      secondaryCta: "Explore Opportunities",
      showCard: true,
      pillars: rows([{ text: "Learn practical skills" }, { text: "Get job-ready" }, { text: "Intern on real projects" }]),
    },
  },
  "launchpad.how": {
    page: "launchpad",
    label: "How it works",
    fields: [...heading, t("subtitle", "Second line of the title"), t("linkLabel", "Link on the right")],
    lists: [{ name: "steps", label: "Stages", itemLabel: "Stage", titleField: "title", fixed: true, fields: [t("title", "Title"), ta("text", "Text")] }],
    defaults: {
      visible: true,
      eyebrow: "How it works",
      title: "One path. Four stages.",
      subtitle: "From your first lesson to a real opportunity.",
      linkLabel: "See if you qualify →",
      steps: rows([
        { title: "Learn", text: "Join a structured program built around the skills companies actually hire for." },
        { title: "Build Skills", text: "Work on hands-on projects and assignments that become your portfolio." },
        { title: "Get Prepared", text: "CV review, mock interviews and workplace skills, so you are ready on day one." },
        { title: "Internship", text: "Pass the evaluation and join real client projects inside Martians." },
      ]),
    },
  },
  "launchpad.programs": {
    page: "launchpad",
    label: "Programs section",
    description: "The programs themselves are edited under Solutions → Launchpad.",
    fields: [...heading, ta("text", "Intro text"), tg("showNote", "Show the “sample tracks” note"), t("note", "Note text")],
    defaults: {
      visible: true,
      eyebrow: "Learning programs",
      title: "Skills the market is hiring for",
      text: "Every track mixes guided learning with real projects and ends with career preparation.",
      showNote: true,
      note: "Sample tracks · final programs announced soon",
    },
  },
  "launchpad.internships": {
    page: "launchpad",
    label: "Internships",
    fields: [
      t("eyebrow", "Small label above the title"),
      t("title", "Title"),
      t("highlight", "Orange words at the end of the title"),
      ta("text", "Text"),
      tg("showNote", "Show the highlighted note"),
      t("noteTitle", "Note, bold start"),
      ta("noteText", "Note text"),
      tg("showCard", "Show the readiness card"),
      t("cardLabel", "Card label"),
      t("cardBadge", "Card badge"),
      t("profileName", "Profile name"),
      t("profileSub", "Profile subtitle"),
      t("cardNext", "Card last line"),
    ],
    lists: [
      { name: "steps", label: "Steps", itemLabel: "Step", titleField: "title", fixed: true, fields: [t("title", "Title"), t("text", "Text")] },
      { name: "checklist", label: "Readiness card rows", itemLabel: "Row", titleField: "label", fields: [t("label", "Label"), t("value", "Value")] },
    ],
    defaults: {
      visible: true,
      eyebrow: "Internship opportunities",
      title: "Real projects, then",
      highlight: "real companies",
      text: "After your program you are evaluated on your work and your CV. Pass, and you intern inside Martians on projects for our clients. Do well there, and we recommend you to large companies.",
      showNote: true,
      noteTitle: "A recommendation you earn:",
      noteText: "we only recommend people who proved themselves on real work. That is why our recommendation carries weight with companies.",
      showCard: true,
      cardLabel: "Candidate readiness",
      cardBadge: "Ready for internship",
      profileName: "Student profile",
      profileSub: "Example · Frontend track",
      cardNext: "Next: internship on a Martians client project",
      steps: rows([
        { title: "Complete your program", text: "Finish the track and its portfolio projects." },
        { title: "Pass the readiness assessment", text: "A practical task and an interview with our mentors." },
        { title: "Intern inside Martians", text: "Work on real projects for Martians clients, with a team lead." },
        { title: "Get recommended", text: "Strong performers are recommended to large companies." },
      ]),
      checklist: rows([
        { label: "Program completed", value: "✓" },
        { label: "Portfolio projects", value: "3 / 3" },
        { label: "Mock interview", value: "✓" },
        { label: "CV reviewed", value: "✓" },
      ]),
    },
  },
  "launchpad.why": {
    page: "launchpad",
    label: "Why choose us",
    fields: [
      ...heading,
      ta("text", "Intro text"),
      tg("showTable", "Show the comparison table"),
      t("colLabel", "Table: first column"),
      t("colThem", "Table: “typical course” column"),
      t("colUs", "Table: our column"),
    ],
    lists: [
      { name: "cards", label: "Cards (the third one is highlighted)", itemLabel: "Card", titleField: "title", fixed: true, fields: [t("title", "Title"), ta("text", "Text")] },
      { name: "rows", label: "Comparison rows", itemLabel: "Row", titleField: "label", fields: [t("label", "What you get"), t("them", "Typical course"), t("us", "Launchpad")] },
    ],
    defaults: {
      visible: true,
      eyebrow: "Why choose us",
      title: "Not just another course",
      text: "Most courses stop at a certificate. We connect three things that usually live apart.",
      showTable: true,
      colLabel: "What you get",
      colThem: "Typical course",
      colUs: "Martians Launchpad",
      cards: rows([
        { title: "Education", text: "Structured, practical programs taught through projects, not slides." },
        { title: "Preparation", text: "CV, portfolio, interviews and workplace skills, built into every track." },
        { title: "Access", text: "An evaluated internship on real Martians client projects, then a recommendation for top performers." },
      ]),
      rows: rows([
        { label: "Practical, project-based learning", them: "Sometimes", us: "Every track" },
        { label: "Portfolio you can show employers", them: "Rarely", us: "Included" },
        { label: "CV review and mock interviews", them: "No", us: "Included" },
        { label: "Internship on real client projects", them: "No", us: "Earned by evaluation" },
        { label: "Recommendation to large companies", them: "No", us: "For top performers" },
        { label: "A mentor who follows your progress", them: "No", us: "Yes" },
      ]),
    },
  },
  "launchpad.faq": {
    page: "launchpad",
    label: "FAQ section",
    description: "The questions themselves are edited under Solutions → Launchpad.",
    fields: [t("title", "Title"), t("ctaPrefix", "Line under the questions"), t("ctaLabel", "Link text")],
    defaults: { visible: true, title: "Questions before you apply", ctaPrefix: "Still unsure?", ctaLabel: "Apply and we will call you →" },
  },
  "launchpad.apply": {
    page: "launchpad",
    label: "Application form",
    description: "Hiding this section closes applications on the site.",
    fields: [t("eyebrow", "Small label"), t("title", "Title"), t("highlight", "Underlined words at the end"), ta("text", "Text")],
    lists: [{ name: "points", label: "Reassurance points", itemLabel: "Point", titleField: "text", fields: [t("text", "Text")] }],
    defaults: {
      visible: true,
      eyebrow: "Apply",
      title: "Ready to Turn Your Skills Into",
      highlight: "Opportunities?",
      text: "Take the first step toward your professional journey. Tell us about yourself and let us help you get started.",
      points: rows([
        { text: "Takes about 3 minutes" },
        { text: "Our team reviews every application" },
        { text: "We contact you by phone, WhatsApp or email" },
      ]),
    },
  },
  "launchpad.footer": {
    page: "launchpad",
    label: "Footer",
    fields: [t("slogan", "Slogan"), ta("text", "Text under the slogan")],
    defaults: { visible: true, slogan: "From Learn to Earn", text: "A solution by Martians. Courses, career preparation and real project experience." },
  },
} satisfies Record<string, Omit<SectionDef, "key">>;

export type SectionKey = keyof typeof defs;
type Widen<T> = { [P in keyof T]: T[P] extends boolean ? boolean : T[P] };
export type SectionData<K extends SectionKey> = Widen<(typeof defs)[K]["defaults"]>;
export type Row<K extends SectionKey, L extends keyof SectionData<K>> = SectionData<K>[L] extends Array<infer R> ? R : never;

export const sectionDefs: Record<SectionKey, SectionDef> = Object.fromEntries(
  Object.entries(defs).map(([key, d]) => [key, { key, ...d } as SectionDef]),
) as Record<SectionKey, SectionDef>;

export const isSectionKey = (k: string): k is SectionKey => k in defs;

/** Saved value + defaults. Saved lists replace the default list; missing fields fall back. */
export function mergeSection<K extends SectionKey>(key: K, saved: Record<string, unknown> | undefined): SectionData<K> {
  const d = defs[key].defaults as Record<string, unknown>;
  if (!saved) return d as SectionData<K>;
  const out: Record<string, unknown> = { ...d };
  for (const k of Object.keys(d)) {
    if (saved[k] === undefined) continue;
    if (Array.isArray(d[k]) !== Array.isArray(saved[k])) continue;
    out[k] = saved[k];
  }
  return out as SectionData<K>;
}

/** Only the rows the admin left visible. */
export const shown = <R extends { visible: boolean }>(list: R[]) => list.filter((r) => r.visible);
