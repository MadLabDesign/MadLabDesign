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
  /** Image shown by the Preview button. Leave out for no preview. */
  preview?: string;
}

export const freebies: Freebie[] = [
  {
    title: 'MadLab wallpaper',
    description: 'A free MadLab wallpaper for your desktop or phone (JPG, 1000 × 750).',
    type: 'Wallpaper',
    href: '/downloads/madlab-wallpaper.jpg',
    preview: '/downloads/madlab-wallpaper.jpg',
  },
];
