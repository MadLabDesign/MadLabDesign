import { defineConfig, Plugin, ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import {
  pages,
  withSiteName,
  pageUrl,
  SITE_URL,
  SITE_NAME,
  breadcrumbJsonLd,
  blogPostingJsonLd,
} from './src/content/seo';
import { caseStudies } from './src/content/caseStudies';
import { noscriptHtml, NoscriptPost } from './src/content/noscript';

// Content security policy. Only added to production builds: Vite's dev server
// needs inline scripts and a websocket for hot reloading.
// styled-components injects <style> tags, so style-src needs 'unsafe-inline'.
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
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
  /** Name used in the breadcrumb trail (defaults to the page title) */
  crumb?: string;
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
          caseStudy: meta.case || undefined,
          body: (raw.match(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?([\s\S]*)$/) || [
            '',
            raw,
          ])[1],
        },
      };
    })
    .filter(post => !post.draft);
};

/** Breadcrumbs for every inner page, plus BlogPosting for posts */
const pageJsonLd = (route: RouteMeta, posts: NoscriptPost[]): object[] => {
  if (route.path === '/' || route.noindex) return [];
  const parts = route.path.split('/').filter(Boolean);
  const section = parts[0];
  const names: Record<string, string> = {
    work: 'Work',
    blog: 'Blog',
    about: 'About',
    freebies: 'Freebies',
    contact: 'Contact',
    privacy: 'Privacy',
  };
  const trail = [{ name: 'Home', path: '/' }];
  if (names[section]) trail.push({ name: names[section], path: `/${section}` });
  if (parts.length > 1)
    trail.push({
      name: route.post ? route.post.title : route.crumb || route.title,
      path: route.path,
    });
  const data: object[] = [];
  const person = { '@id': `${SITE_URL}/#blaine` };
  const base = {
    '@context': 'https://schema.org',
    url: pageUrl(route.path),
    name: route.title,
    description: route.description,
    inLanguage: 'en-ZA',
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
  // Tells AI search engines and crawlers what kind of page this is, and who it is about
  if (route.path === '/about')
    data.push({ ...base, '@type': 'ProfilePage', mainEntity: person });
  if (route.path === '/contact') data.push({ ...base, '@type': 'ContactPage' });
  if (route.path === '/work')
    data.push({
      ...base,
      '@type': 'CollectionPage',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: caseStudies.map((study, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: pageUrl(`/work/${study.slug}`),
          name: study.title,
        })),
      },
    });
  if (route.path === '/blog')
    data.push({
      ...base,
      '@type': 'Blog',
      author: person,
      blogPost: posts.map(post => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: pageUrl(`/blog/${post.slug}`),
        datePublished: post.date,
      })),
    });
  if (route.path.indexOf('/work/') === 0)
    data.push({
      ...base,
      '@type': 'Article',
      headline: route.crumb || route.title,
      author: person,
      about: route.description,
      mainEntityOfPage: pageUrl(route.path),
    });
  if (route.post)
    data.push(
      blogPostingJsonLd({
        slug: route.post.slug,
        title: route.post.title,
        summary: route.post.summary,
        date: route.post.date,
      }),
    );
  data.push(breadcrumbJsonLd(trail));
  return data;
};

/** Swap the page-specific tags in the built index.html */
const renderRoute = (
  html: string,
  route: RouteMeta,
  posts: NoscriptPost[],
) => {
  const url = pageUrl(route.path);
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
    // Structured data in the static HTML, so crawlers do not need to run JavaScript
    (h: string) => {
      const data = pageJsonLd(route, posts);
      if (!data.length) return h;
      const json = JSON.stringify(data.length === 1 ? data[0] : data).replace(
        /</g,
        '\\u003c',
      );
      return h.replace(
        '</head>',
        `  <script type="application/ld+json" id="page-jsonld">${json}</script>\n</head>`,
      );
    },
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
        crumb: study.title,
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
        const loc = pageUrl(route.path);
        return `  <url><loc>${loc}</loc><lastmod>${route.lastmod ||
          today}</lastmod></url>`;
      })
      .join('\n');
    fs.writeFileSync(
      path.join(dir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );

    // llms.txt: a short, plain-text guide to the site for AI assistants and
    // AI search engines (see llmstxt.org). Built from the same data as the pages.
    const line = (r: RouteMeta, title: string) =>
      `- [${title}](${pageUrl(r.path)}): ${r.description}`;
    const llms = [
      `# ${SITE_NAME}`,
      '',
      '> Portfolio and blog of Blaine Lingard, a senior front-end engineer and UX/UI designer based in Cape Town, South Africa. 15+ years building e-commerce products with React, Next.js and TypeScript.',
      '',
      '## Main pages',
      ...routes
        .filter(r => !r.noindex && !r.post && r.path.indexOf('/work/') !== 0)
        .map(r => line(r, r.title.replace(/ \| MadLab Design$/, ''))),
      '',
      '## Case studies',
      ...routes
        .filter(r => r.path.indexOf('/work/') === 0)
        .map(r => line(r, r.crumb || r.title)),
      '',
      '## Blog posts',
      ...routes.filter(r => r.post).map(r => line(r, (r.post as NoscriptPost).title)),
      '',
      '## Contact',
      '- hello@madlab.design',
      '',
    ].join('\n');
    fs.writeFileSync(path.join(dir, 'llms.txt'), llms);

    // RSS feed of the blog, newest first
    const feedPosts = routes
      .filter(r => r.post)
      .sort((a, b) => (b.lastmod || '').localeCompare(a.lastmod || ''));
    const item = (r: RouteMeta) =>
      `  <item>\n    <title>${escapeHtml(
        (r.post as NoscriptPost).title,
      )}</title>\n    <link>${pageUrl(r.path)}</link>\n    <guid>${pageUrl(
        r.path,
      )}</guid>\n    <pubDate>${new Date(
        r.lastmod || today,
      ).toUTCString()}</pubDate>\n    <description>${escapeHtml(
        r.description,
      )}</description>\n  </item>`;
    fs.writeFileSync(
      path.join(dir, 'feed.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>${SITE_NAME} Blog</title>\n  <link>${pageUrl(
        '/blog',
      )}</link>\n  <description>Short write-ups on design, front-end code and building for e-commerce.</description>\n  <language>en-za</language>\n${feedPosts
        .map(item)
        .join('\n')}\n</channel>\n</rss>\n`,
    );

    // The host does not compress files on the fly, so write .gz and .br copies
    // next to the big text files. public/.htaccess serves them to browsers that
    // accept them. Only files that actually get smaller are kept.
    const compressible = /\.(js|css|svg)$/;
    const walk = (folder: string): string[] =>
      fs.existsSync(folder)
        ? fs.readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
            const full = path.join(folder, entry.name);
            return entry.isDirectory() ? walk(full) : [full];
          })
        : [];
    ['assets', 'work'].forEach(sub =>
      walk(path.join(dir, sub))
        .filter(file => compressible.test(file))
        .forEach(file => {
          const source = fs.readFileSync(file);
          const gz = zlib.gzipSync(source, { level: 9 });
          const br = zlib.brotliCompressSync(source, {
            params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
          });
          if (gz.length < source.length) fs.writeFileSync(`${file}.gz`, gz);
          if (br.length < source.length) fs.writeFileSync(`${file}.br`, br);
        }),
    );
  },
});

// Starts the fonts the first screen needs while the CSS is still downloading,
// so the headline does not wait for them. File names carry a hash, so they are
// read from the finished bundle.
const fontPreload = (): Plugin => ({
  name: 'madlab-font-preload',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      if (ctx.server || !ctx.bundle) return html;
      const links = Object.keys(ctx.bundle)
        .filter(file =>
          /assets\/(oxanium-latin|metropolis-(regular|light|medium)-webfont)-[\w-]+\.woff2$/.test(
            file,
          ),
        )
        .map(
          file =>
            `<link rel="preload" as="font" type="font/woff2" href="/${file}" crossorigin />`,
        )
        .join('\n  ');
      return html.replace('</head>', `  ${links}\n</head>`);
    },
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
    fontPreload(),
  ],
  define: { __BUILD_VERSION__: JSON.stringify(BUILD_VERSION) },
  server: { port: 3000, open: false },
  preview: { port: 5055 },
  build: { outDir: 'build', sourcemap: false, target: 'es2019' },
}));
