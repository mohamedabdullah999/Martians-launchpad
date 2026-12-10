import defaults from "../../../db/seed/defaults.json";

export type SiteSettings = typeof defaults.site;

export type Service = { id: string; title: string; summary: string; icon: string };
export type Partner = { id: string; name: string; logoUrl: string; websiteUrl: string; description: string };
export type Solution = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  logoUrl: string;
  status: "live" | "soon";
};
export type MediaPost = {
  id: string;
  kind: "image" | "video" | "text";
  title: string;
  body: string;
  mediaUrl: string;
  publishedAt: string;
};

export type Program = {
  id: string;
  code: string;
  name: string;
  level: string;
  description: string;
  skills: string[];
  duration: string;
};
export type Faq = { id: string; q: string; a: string };

export const defaultContent = defaults;
