import React, { FunctionComponent, useEffect, useState } from 'react';
import Seo from 'components/seo/Seo';
import {
  withSiteName,
  pageUrl,
  blogPostingJsonLd,
  breadcrumbJsonLd,
} from 'content/seo';
import { Link, Redirect, RouteComponentProps } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Buttons } from '../../components/buttons/Button';
import Listen from 'components/listen/Listen';
import { WorkPage, Inner, BackLink, CtaBar } from '../work/Work.style';
import { loadPosts, formatDate, Post } from 'lib/posts';
import { caseStudies } from 'content/caseStudies';
import {
  PostMeta,
  Article,
  ArticleTitle,
  Prose,
  DraftBadge,
  ShareBar,
  RelatedWork,
} from './Blog.style';

// Solid icons, drawn on a 24px grid
const icons: { [key: string]: string } = {
  LinkedIn:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  X:
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.29 19.494h2.039L6.486 3.24H4.298l13.311 17.407z',
  WhatsApp:
    'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  Email:
    'M2 5h20a1 1 0 011 1v12a1 1 0 01-1 1H2a1 1 0 01-1-1V6a1 1 0 011-1zm1.6 2.2L12 13l8.4-5.8-.5-.7L12 11.6 4.1 6.5l-.5.7z',
  Link:
    'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
};

const Icon: FunctionComponent<{ name: string }> = ({ name }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d={icons[name]} />
  </svg>
);

const BlogPost: FunctionComponent<RouteComponentProps<{ slug: string }>> = ({
  match,
}) => {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadPosts().then(setPosts, () => setPosts([]));
  }, []);

  const post = posts && posts.find(item => item.slug === match.params.slug);

  if (posts && !post) return <Redirect to="/blog" />;

  const study = post && caseStudies.find(c => c.slug === post.caseStudy);
  const url = post ? pageUrl(`/blog/${post.slug}`) : '';
  const shareLinks = post
    ? [
        {
          label: 'LinkedIn',
          href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            url,
          )}`,
        },
        {
          label: 'X',
          href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
            url,
          )}&text=${encodeURIComponent(post.title)}`,
        },
        {
          label: 'WhatsApp',
          href: `https://wa.me/?text=${encodeURIComponent(
            `${post.title} ${url}`,
          )}`,
        },
        {
          label: 'Email',
          href: `mailto:?subject=${encodeURIComponent(
            post.title,
          )}&body=${encodeURIComponent(url)}`,
        },
      ]
    : [];

  const copyLink = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(done, () => undefined);
    }
  };

  return (
    <WorkPage>
      {post && (
        <Seo
          title={withSiteName(post.title)}
          description={post.summary || post.title}
          path={`/blog/${post.slug}`}
          type="article"
          noindex={post.draft}
          jsonLd={[
            blogPostingJsonLd(post),
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
          ]}
        />
      )}
      <Inner>
        <BackLink to="/blog">← All posts</BackLink>
        {post && (
          <Article>
            <PostMeta>
              <span>Blaine Lingard</span>
              <span>{formatDate(post.date)}</span>
              <span>{post.readingMinutes} min read</span>
              {post.tags.length > 0 && <span>{post.tags.join(', ')}</span>}
            </PostMeta>
            <ArticleTitle>
              {post.title}
              {post.draft && <DraftBadge>DRAFT</DraftBadge>}
            </ArticleTitle>
            <Listen title={post.title} markdown={post.body} />
            <Prose>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.body}
              </ReactMarkdown>
            </Prose>
            {study && (
              <RelatedWork aria-label="Related case study">
                <p>Related case study</p>
                <Link to={`/work/${study.slug}`}>{study.title}</Link>
                <span>{study.summary}</span>
              </RelatedWork>
            )}
            <ShareBar aria-label="Share this article">
              <p>Share</p>
              {shareLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={`Share on ${link.label}`}
                  data-tooltip={`Share on ${link.label}`}
                >
                  <Icon name={link.label} />
                </a>
              ))}
              <button
                type="button"
                onClick={copyLink}
                aria-label="Copy link"
                data-tooltip={copied ? 'Copied!' : 'Copy link'}
              >
                <Icon name="Link" />
              </button>
            </ShareBar>
            <CtaBar>
              <p>Working on something similar?</p>
              <Link to="/contact">
                <Buttons className="ripple">Let's talk</Buttons>
              </Link>
            </CtaBar>
          </Article>
        )}
      </Inner>
    </WorkPage>
  );
};

export default BlogPost;
