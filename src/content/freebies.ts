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
  /** Image (or MP4 video) shown on the card and by the Preview button. Leave out for no preview. */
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
  {
    title: 'Cool ape portrait',
    description: 'A suave 3D ape in shades and a bow tie (JPG, 864 × 1152).',
    type: 'Wallpaper',
    href: '/downloads/cool-ape-portrait.jpg',
    preview: '/downloads/cool-ape-portrait.jpg',
  },
  {
    title: 'Cool ape trio',
    description: 'Three angles of the same cigar-chomping ape (JPG, 1344 × 756).',
    type: 'Wallpaper',
    href: '/downloads/cool-ape-trio.jpg',
    preview: '/downloads/cool-ape-trio.jpg',
  },
  {
    title: 'Cool ape in a tuxedo',
    description: 'A moody 3D ape in a black tux and bow tie, perfect for a phone wallpaper (JPG, 1449 × 2576).',
    type: 'Wallpaper',
    href: '/downloads/cool-ape-tuxedo.jpg',
    preview: '/downloads/cool-ape-tuxedo.jpg',
  },
  {
    title: 'Cool ape video',
    description: 'A short looping clip to use as a live wallpaper or social background (MP4).',
    type: 'Video',
    href: '/downloads/cool-ape-video.mp4',
    preview: '/downloads/cool-ape-video.mp4',
  },
  {
    title: 'Claude QA checklist plugin',
    description:
      'A Claude Code plugin: run /qa-checklist on a branch and get a manual test plan for your QA tester (ZIP).',
    type: 'Claude plugin',
    href: '/downloads/qa-checklist-plugin.zip',
    preview: '/downloads/qa-checklist-thumbnail.svg',
  },
  {
    title: 'Claude PR writer plugin',
    description:
      'A Claude Code plugin: run /pr-writer and get a clear pull request description (or a tidy commit message) written from your real diff (ZIP).',
    type: 'Claude plugin',
    href: '/downloads/pr-writer-plugin.zip',
    preview: '/downloads/pr-writer-thumbnail.svg',
  },
  {
    title: 'Claude accessibility audit plugin',
    description:
      'A Claude Code plugin: run /a11y-audit to check the UI you changed against WCAG 2.2 AA, in plain English, with fixes (ZIP).',
    type: 'Claude plugin',
    href: '/downloads/a11y-audit-plugin.zip',
    preview: '/downloads/a11y-audit-thumbnail.svg',
  },
  {
    title: 'Claude Code Dojo plugin',
    description:
      'A daily coding kata for Claude: a short lesson, quiz questions, an AI tutor, plus XP, belts and streaks. Needs Claude with artifacts (ZIP).',
    type: 'Claude plugin',
    href: '/downloads/code-dojo-plugin.zip',
    preview: '/downloads/code-dojo-thumbnail.svg',
  },
];
