# MadLab Design

The portfolio and blog of Blaine Lingard, a senior front-end engineer and UX/UI designer based in Cape Town. Live at [madlab.design](https://madlab.design).

Built with React, TypeScript, Vite and styled-components.

## Getting started

You need Node 24 (see `.nvmrc`).

```bash
npm install
npm start          # dev server at http://localhost:3000
npm run build      # typecheck, then build to build/
npm run preview    # serve the finished build locally
npm run typecheck  # TypeScript only
npm run format     # Prettier, for src/
```

## Where things live

- `src/pages/`: one folder per page (home, about, work, blog, freebies, contact, privacy).
- `src/content/`: the words and data. Edit copy in `copy.ts`, case studies in `caseStudies.ts`, downloads in `freebies.ts`, and page titles and descriptions in `seo.ts`.
- `src/content/posts/`: blog posts, one Markdown file each.
- `src/components/`: shared pieces such as the header, footer, mascot and SEO tags.
- `public/`: files served as they are: favicons, CV, downloads, `robots.txt` and `.htaccess`.

## Writing a blog post

Add a Markdown file to `src/content/posts/`. The file name becomes the address (`my-post.md` is `/blog/my-post`). Start it with this header:

```
---
title: My post title
date: 2026-01-31
summary: One sentence for the blog list and link previews.
tags: performance, react
case: onedayonly-frontend-architecture
---
```

- `case` is optional. It adds a "Related case study" box to the post. Use a slug from `src/content/caseStudies.ts`.
- `draft: true` is optional. Drafts show only in development.
- Two posts on the same day: give the later one a time, for example `2026-01-31T15:00:00+02:00`, so they sort correctly.

## What the build produces

`npm run build` writes more than the app. For every page it writes a real HTML file with its own title, description, canonical address, structured data (JSON-LD) and a no-JavaScript copy of the text. It also writes:

- `sitemap.xml`
- `feed.xml`, the blog's RSS feed
- `llms.txt`, a plain-text guide to the site for AI assistants
- `404.html`, a copy of the app shell for unknown addresses
- `.gz` and `.br` copies of the big JS, CSS and SVG files

You don't edit these by hand. Change the content files and rebuild.

## Contact form

The contact forms email hello@madlab.design through [Web3Forms](https://web3forms.com).

1. Enter hello@madlab.design on web3forms.com to get a free access key (it arrives by email).
2. Create `.env.local` (git-ignored) with `VITE_WEB3FORMS_KEY=<your key>`.
3. For the live site, set the same variable before `npm run deploy:ftp`, because the key is baked in at build time.

Spam protection: a hidden honeypot field, a minimum fill time, a link-stuffing check and Web3Forms' own filtering. You can also switch on hCaptcha in the Web3Forms dashboard.

## Deploying

The live site is the Vite build (`build/`), uploaded over FTPS to `public_html/` by [deploy/lftp.sh](deploy/lftp.sh). The FTP login comes from your own lftp setup (`~/.netrc` or an lftp bookmark), never from this repo.

```bash
npm run deploy:ftp:dry                 # show what would be uploaded, change nothing
npm run deploy:ftp                     # bump the minor version, build, then upload new and changed files
npm run deploy:ftp:major               # same, but bump the major version
sh deploy/lftp.sh --delete --dry-run   # show what would be REMOVED from the server
sh deploy/lftp.sh --delete             # remove server files that are not in build/
```

- `deploy:ftp` changes the version in `package.json` and `package-lock.json`. Commit that change afterwards. The footer shows the version.
- A normal deploy never deletes. Old hashed files in `assets/` stay on purpose, so pages a visitor already has open keep working. Pages you remove from the site also stay live until you prune with `--delete`, so read its dry run first.
- `.well-known/`, `cgi-bin/` and `.DS_Store` are never uploaded or deleted.
- `public/.htaccess` is part of the build. It redirects http to https and sets caching and security headers. [deploy/nginx.conf](deploy/nginx.conf) is the same setup for nginx.

## Licence

MIT. See [LICENCE](LICENCE).
