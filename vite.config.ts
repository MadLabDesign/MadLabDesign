import { defineConfig, Plugin, ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import fs from 'fs';
import path from 'path';
import { pages, SITE_URL, withSiteName } from './src/content/seo';
import { caseStudies } from './src/content/caseStudies';
import { noscriptHtml, NoscriptPost } from './src/content/noscript';

// Content security policy. Only added to production builds: Vite's dev server
// needs inline scripts and a websocket for hot reloading.
// styled-components injects <style> tags, so style-src needs 'unsafe-inline'.
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
  "connect-src 'self' https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

// Version shown in the footer, e.g. "1.2". Bump "version" in package.json
// (npm version minor) before a deploy to change it.
const BUILD_VERSION = JSON.parse(fs.readFileSync('./package.json', 'utf8'))
  .version.split('.')
  .slice(0, 2)
  .join('.');

let resolved: ResolvedConfig;

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  lastmod?: string;
  /** Post body, used for the no-JavaScript copy */
  post?: NoscriptPost;
}

/** Published blog posts, read from the Markdown front matter */
const readPosts = (root: string): RouteMeta[] => {
  const dir = path.resolve(root, 'src/content/posts');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
      const meta: Record<string, string> = {};
      (match ? match[1] : '').split(/\r?\n/).forEach(line => {
        const i = line.indexOf(':');
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
      });
      const slug = file.replace(/\.md$/, '');
      return {
        path: `/blog/${slug}`,
        title: withSiteName(meta.title || slug),
        description: meta.summary || meta.title || slug,
        type: 'article' as const,
        lastmod: meta.date,
        draft: meta.draft === 'true',
        post: {
          slug,
          title: meta.title || slug,
          date: meta.date || '',
          summary: meta.summary || '',
          body: (raw.match(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?([\s\S]*)$/) || [
            '',
            raw,
          ])[1],
        },
      };
    })
    .filter(post => !post.draft);
};

/** Swap the page-specific tags in the built index.html */
const renderRoute = (
  html: string,
  route: RouteMeta,
  posts: NoscriptPost[],
) => {
  const url = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const meta = (key: string, value: string) => (source: string) =>
    source.replace(
      new RegExp(`(<meta ${key}[^>]*content=")[^"]*(")`),
      `$1${value}$2`,
    );
  return [
    (h: string) =>
      h.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`),
    meta('name="description"', description),
    meta('name="robots"', route.noindex ? 'noindex, follow' : 'index, follow'),
    meta('property="og:type"', route.type || 'website'),
    meta('property="og:title"', title),
    meta('property="og:description"', description),
    meta('property="og:url"', url),
    meta('name="twitter:title"', title),
    meta('name="twitter:description"', description),
    (h: string) =>
      h.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`),
    // The page's own copy, readable without JavaScript
    (h: string) =>
      h.replace(/<noscript>[\s\S]*?<\/noscript>/, () =>
        noscriptHtml(route.path, posts),
      ),
  ].reduce((acc, step) => step(acc), html);
};

const siteSetup = (): Plugin => ({
  name: 'madlab-site-setup',
  configResolved(config) {
    resolved = config;
  },
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      const tag = ctx.server
        ? ''
        : `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`;
      return html.replace('<!--CSP-->', tag);
    },
  },
  // GitHub Pages serves 404.html for unknown paths, so a copy of the app shell
  // makes deep links like /work/some-case-study work after a refresh.
  closeBundle() {
    const dir = path.resolve(resolved.root, resolved.build.outDir);
    const index = path.join(dir, 'index.html');
    if (!fs.existsSync(index)) return;
    fs.copyFileSync(index, path.join(dir, '404.html'));

    // One real HTML file per route, each with its own title, description and
    // canonical URL. Static hosts then answer deep links with a normal 200
    // (not the 404.html fallback), which is what search engines need to index.
    const routes: RouteMeta[] = [
      ...pages,
      ...caseStudies.map(study => ({
        path: `/work/${study.slug}`,
        title: withSiteName(study.title),
        description: study.summary,
        type: 'article' as const,
      })),
      ...readPosts(resolved.root),
    ];
    const template = fs.readFileSync(index, 'utf8');
    const posts = routes.filter(r => r.post).map(r => r.post as NoscriptPost);
    routes.forEach(route => {
      if (route.path === '/') {
        fs.writeFileSync(index, renderRoute(template, route, posts));
        return;
      }
      const target = path.join(dir, route.path);
      fs.mkdirSync(target, { recursive: true });
      fs.writeFileSync(
        path.join(target, 'index.html'),
        renderRoute(template, route, posts),
      );
    });

    const today = new Date().toISOString().slice(0, 10);
    const urls = routes
      .filter(route => !route.noindex)
      .map(route => {
        const loc = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
        return `  <url><loc>${loc}</loc><lastmod>${route.lastmod ||
          today}</lastmod></url>`;
      })
      .join('\n');
    fs.writeFileSync(
      path.join(dir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
  },
});

export default defineConfig(({ command }) => ({
  plugins: [
    react({
      babel: {
        plugins: [
          // Readable class names in the inspector (dev only, so the
          // production build stays small), e.g. Home.style__HomePage-sc-1abc
          [
            'babel-plugin-styled-components',
            { displayName: command === 'serve', fileName: command === 'serve' },
          ],
        ],
      },
    }),
    tsconfigPaths(),
    siteSetup(),
  ],
  define: { __BUILD_VERSION__: JSON.stringify(BUILD_VERSION) },
  server: { port: 3000, open: false },
  preview: { port: 5055 },
  build: { outDir: 'build', sourcemap: false, target: 'es2019' },
}));
