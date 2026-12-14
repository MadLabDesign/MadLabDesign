// Downloadable freebies (UI kits, icon packs, templates, snippets...).
// The "Downloads" section on the page only appears once you add an item here.
//
// Example:
// {
//   title: 'Dashboard UI kit',
//   description: 'A free Figma kit with 30 components.',
//   type: 'Figma',
//   href: 'https://www.figma.com/community/file/...',
// },

export interface Freebie {
  title: string;
  description: string;
  /** Small label, e.g. "Figma", "Icons", "Template" */
  type: string;
  href: string;
}

export const freebies: Freebie[] = [];
