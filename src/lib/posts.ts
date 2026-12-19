// Loads the Markdown posts in src/content/posts.
//
// To publish: add a .md file to src/content/posts with this header:
//
//   ---
//   title: My post title
//   date: 2026-01-31
//   summary: One sentence shown on the blog list and in link previews.
//   tags: performance, react
//   case: my-case-study-slug   <- optional. Shows a link to that case study.
//   draft: true        <- optional. Drafts only show in development.
//   ---
//
// The file name becomes the URL: my-post.md -> /blog/my-post

export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  /** Slug of a related case study, from the "case:" header */
  caseStudy?: string;
  body: string;
  readingMinutes: number;
}

// Every post is a raw Markdown string, loaded lazily so it ships as its own chunk
const modules = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const parse = (slug: string, raw: string): Post => {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  const meta: { [key: string]: string } = {};
  let body = raw;
  if (match) {
    body = match[2];
    match[1].split(/\r?\n/).forEach(line => {
      const index = line.indexOf(':');
      if (index > 0) {
        meta[line.slice(0, index).trim()] = line.slice(index + 1).trim();
      }
    });
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || '',
    summary: meta.summary || '',
    tags: (meta.tags || '')
      .split(',')
      .map(tag => tag.trim())
      .filter(Boolean),
    draft: meta.draft === 'true',
    caseStudy: meta.case || undefined,
    body,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
};

let cache: Promise<Post[]> | undefined;

export const loadPosts = (): Promise<Post[]> => {
  if (!cache) {
    cache = Promise.all(
      Object.keys(modules).map(async path => {
        const raw = await modules[path]();
        const slug = path.replace(/^.*\//, '').replace(/\.md$/, '');
        return parse(slug, raw);
      }),
    ).then(posts =>
      posts
        .filter(post => !import.meta.env.PROD || !post.draft)
        // Newest first. Same-day posts: give the later one a time in its date,
        // e.g. 2026-12-16T15:00:00+02:00
        .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)),
    );
  }
  return cache;
};

export const formatDate = (date: string) => {
  const parsed = new Date(date);
  return isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
};
