// Builds the plain-HTML copy of each page that goes into <noscript> at build
// time, so the words are readable by crawlers, link previews and people with
// JavaScript off. Used only by vite.config.ts. Keep it free of imports from
// the React app.

import { home, about, howIWork, contact, CONTACT_EMAIL, CV_PATH } from './copy';
import { caseStudies } from './caseStudies';
import { freebies } from './freebies';

export interface NoscriptPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  caseStudy?: string;
  body: string;
}

const esc = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const inline = (text: string) =>
  esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

/** Small Markdown subset: headings, lists, paragraphs, bold, code, links */
export const markdownToHtml = (md: string) =>
  md
    .trim()
    .split(/\n\s*\n/)
    .map(block => {
      const lines = block.split('\n');
      const heading = block.match(/^(#{2,4})\s+(.*)$/);
      if (heading) {
        const level = heading[1].length;
        return `<h${level}>${inline(heading[2])}</h${level}>`;
      }
      if (lines.every(line => /^[-*]\s+/.test(line))) {
        return `<ul>${lines
          .map(line => `<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`)
          .join('')}</ul>`;
      }
      if (lines.every(line => /^\d+\.\s+/.test(line))) {
        return `<ol>${lines
          .map(line => `<li>${inline(line.replace(/^\d+\.\s+/, ''))}</li>`)
          .join('')}</ol>`;
      }
      return `<p>${inline(lines.join(' '))}</p>`;
    })
    .join('\n');

const relatedCase = (slug?: string) => {
  const study = caseStudies.find(c => c.slug === slug);
  return study
    ? `<p>Related case study: <a href="/work/${study.slug}">${esc(
        study.title,
      )}</a></p>`
    : '';
};

const nav = `<nav>
<a href="/">Home</a> · <a href="/work">Work</a> · <a href="/about">About</a> · <a href="/blog">Blog</a> · <a href="/freebies">Freebies</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy</a>
</nav>`;

const body = (path: string, posts: NoscriptPost[]): string => {
  if (path === '/') {
    return `<p>${esc(home.eyebrow)}</p>
<h1>${esc(home.headline)}</h1>
<ul>${home.stats
      .map(s => `<li>${esc(s.value)} ${esc(s.label)}</li>`)
      .join('')}</ul>
<p>${esc(home.intro)}</p>
<p><a href="/contact">${esc(home.hireButton)}</a> · <a href="/work">${esc(home.primaryButton)}</a> · <a href="${CV_PATH}">${esc(
      home.secondaryButton,
    )}</a></p>`;
  }
  if (path === '/about') {
    return `<h1>${esc(about.heading)}</h1>
${about.paragraphs.map(p => `<p>${esc(p)}</p>`).join('\n')}
<p><strong>${esc(about.toolboxLabel)}</strong> ${esc(about.toolbox)}</p>
<p><strong>${esc(about.ruleLabel)}</strong> ${esc(about.rule)}</p>
<h2>${esc(howIWork.heading)}</h2>
<p>${esc(howIWork.intro)}</p>
<ol>${howIWork.steps
      .map(s => `<li><strong>${esc(s.title)}</strong> ${esc(s.text)}</li>`)
      .join('')}</ol>
<p><a href="${CV_PATH}">${esc(about.resumeButton)}</a></p>`;
  }
  if (path === '/work') {
    return `<h1>Work &amp; case studies</h1>
<ul>${caseStudies
      .map(
        c =>
          `<li><a href="/work/${c.slug}">${esc(c.title)}</a> (${esc(
            c.client,
          )}, ${esc(c.year)}): ${esc(c.summary)}</li>`,
      )
      .join('')}</ul>`;
  }
  if (path.indexOf('/work/') === 0) {
    const c = caseStudies.find(study => `/work/${study.slug}` === path);
    if (!c) return '';
    return `<h1>${esc(c.title)}</h1>
<p>${esc(c.client)} · ${esc(c.year)} · ${esc(c.role)}</p>
<p>${esc(c.summary)}</p>
<p><strong>Tools:</strong> ${esc(c.tools.join(', '))}</p>
<h2>The problem</h2>
<p>${esc(c.problem)}</p>
<h2>The process</h2>
<ol>${c.process
      .map(s => `<li><strong>${esc(s.title)}.</strong> ${esc(s.text)}</li>`)
      .join('')}</ol>
<h2>The result</h2>
<p>${esc(c.results)}</p>
${c.metrics.length
      ? `<ul>${c.metrics
          .map(m => `<li><strong>${esc(m.value)}</strong> ${esc(m.label)}</li>`)
          .join('')}</ul>`
      : ''}`;
  }
  if (path === '/blog') {
    return `<h1>Blog</h1>
<ul>${posts
      .map(
        p =>
          `<li><a href="/blog/${p.slug}">${esc(p.title)}</a> (${esc(
            p.date,
          )}): ${esc(p.summary)}</li>`,
      )
      .join('')}</ul>`;
  }
  if (path.indexOf('/blog/') === 0) {
    const post = posts.find(p => `/blog/${p.slug}` === path);
    if (!post) return '';
    return `<h1>${esc(post.title)}</h1>
<p>Blaine Lingard · ${esc(post.date)}</p>
${markdownToHtml(post.body)}
${relatedCase(post.caseStudy)}`;
  }
  if (path === '/freebies') {
    return `<h1>Freebies</h1>
<p>Free stuff for your next project. Grab a download and make it yours.</p>
<h2>Downloads</h2>
<ul>${freebies
      .map(f => `<li><a href="${f.href}" download>${esc(f.title)}</a>: ${esc(f.description)}</li>`)
      .join('')}</ul>`;
  }
  if (path === '/contact') {
    return `<h1>${esc(contact.heading)}</h1>
<p>${esc(contact.intro)}</p>
<p>${contact.options.map(esc).join(' · ')}</p>
<p>${esc(contact.fallbackPrefix)} <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>`;
  }
  if (path === '/privacy') {
    return `<h1>Privacy policy</h1>
<p>This site collects contact-form details you send, and Google Analytics data (you can opt out on the full policy page). Questions or POPIA requests: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>. Enable JavaScript to read the full policy.</p>`;
  }
  return '';
};

/** The full <noscript> element for one route */
export const noscriptHtml = (path: string, posts: NoscriptPost[]) =>
  `<noscript>\n${body(path, posts)}\n${nav}\n<p>Please enable JavaScript for the full interactive site.</p>\n</noscript>`;
