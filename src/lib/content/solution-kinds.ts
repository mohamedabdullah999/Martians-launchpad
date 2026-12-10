/**
 * The lists a solution page can hold, and the fields each list item has.
 * The admin builds its forms from this, so adding a list type = one entry here
 * plus rendering it on the solution's page.
 */
export type KindField = { name: string; label: string; type: "text" | "textarea" | "list"; hint?: string };
export type ItemKind = { kind: string; label: string; plural: string; titleField: string; fields: KindField[] };

export const itemKinds: Record<string, ItemKind> = {
  program: {
    kind: "program",
    label: "Program",
    plural: "Programs / tracks",
    titleField: "name",
    fields: [
      { name: "code", label: "Short code (2–3 letters)", type: "text" },
      { name: "name", label: "Name", type: "text" },
      { name: "level", label: "Level", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "skills", label: "Skills", type: "list", hint: "Comma separated" },
      { name: "duration", label: "Duration", type: "text" },
    ],
  },
  feature: {
    kind: "feature",
    label: "Feature",
    plural: "Features",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "text", label: "Text", type: "textarea" },
    ],
  },
  faq: {
    kind: "faq",
    label: "Question",
    plural: "FAQ",
    titleField: "q",
    fields: [
      { name: "q", label: "Question", type: "text" },
      { name: "a", label: "Answer", type: "textarea" },
    ],
  },
};

/** Which lists each solution's page shows. Solutions not listed use the generic page. */
export function kindsFor(slug: string): ItemKind[] {
  return slug === "launchpad" ? [itemKinds.program, itemKinds.faq] : [itemKinds.feature, itemKinds.faq];
}
