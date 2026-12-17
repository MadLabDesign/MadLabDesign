// Single source of truth for page titles and descriptions.
// Used by the <Seo> component in the browser AND by the build (vite.config.ts)
// to write a correct <head> into each page's static HTML. Keep this file free
// of imports so the build can load it directly.

export const SITE_URL = 'https://madlab.design';
export const SITE_NAME = 'MadLab Design';
/** Adds " | MadLab Design" unless that would push the title past ~60 characters */
export function withSiteName(title: string): string {
  const full = `${title} | ${SITE_NAME}`;
  return full.length <= 60 ? full : title;
}

/** Canonical address of a page. Every page ends in a slash, because the server redirects /work to /work/. */
export const pageUrl = (path: string) =>
  `${SITE_URL}${path.replace(/\/+$/, '')}/`;

export const OG_IMAGE = '/og-image.png';
export const PRIVACY_UPDATED = '17 December 2026';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Keep out of search results */
  noindex?: boolean;
}

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Blaine Lingard | Front-end Engineer & UX/UI Designer',
    description:
      'Senior front-end engineer and UX/UI designer in Cape Town. 15+ years planning, designing and shipping fast products with React, Next.js and TypeScript.',
  },
  {
    path: '/about',
    title: 'About Blaine Lingard | MadLab Design',
    description:
      'Senior software engineer leading front-end decisions and delivery for e-commerce products. Design roots, React and TypeScript, based in Cape Town.',
  },
  {
    path: '/work',
    title: 'Work & Case Studies | MadLab Design',
    description:
      'Case studies from a front-end engineer and UX designer: faster page loads, payment integrations, contract e-signing and mobile app UX.',
  },
  {
    path: '/blog',
    title: 'Blog | MadLab Design',
    description:
      'Short write-ups on design, front-end code and building for e-commerce.',
  },
  {
    path: '/freebies',
    title: 'Free Downloads & Resources | MadLab Design',
    description:
      'Free stuff for your next project: wallpapers and downloads you can grab and use.',
  },
  {
    path: '/contact',
    title: 'Contact Blaine Lingard | MadLab Design',
    description:
      'Get in touch about a project, a role, or just to say hi. Based in Cape Town, working with teams worldwide.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | MadLab Design',
    description:
      'What personal information this site collects, why, and your rights under POPIA.',
  },
  {
    path: '/menu',
    title: 'Menu | MadLab Design',
    description: 'Site menu for MadLab Design: work, about, blog, freebies and contact.',
    noindex: true,
  },
];

export const findPage = (path: string) =>
  pages.find(page => page.path === path);
