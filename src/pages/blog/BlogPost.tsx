import React, { FunctionComponent, useEffect, useState } from 'react';
import Seo from 'components/seo/Seo';
import { SITE_URL, SITE_NAME } from 'content/seo';
import { Link, Redirect, RouteComponentProps } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Buttons } from '../../components/buttons/Button';
import { WorkPage, Inner, BackLink, CtaBar } from '../work/Work.style';
import { loadPosts, formatDate, Post } from 'lib/posts';
import {
  PostMeta,
  Article,
  ArticleTitle,
  Prose,
  DraftBadge,
} from './Blog.style';

const BlogPost: FunctionComponent<RouteComponentProps<{ slug: string }>> = ({
  match,
}) => {
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    loadPosts().then(setPosts, () => setPosts([]));
  }, []);

  const post = posts && posts.find(item => item.slug === match.params.slug);

  if (posts && !post) return <Redirect to="/blog" />;

  return (
    <WorkPage>
      {post && (
        <Seo
          title={`${post.title} | ${SITE_NAME}`}
          description={post.summary || post.title}
          path={`/blog/${post.slug}`}
          type="article"
          noindex={post.draft}
          jsonLd={{
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.summary,
            datePublished: post.date,
            author: { '@type': 'Person', name: 'Blaine Lingard' },
            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          }}
        />
      )}
      <Inner>
        <BackLink to="/blog">← All posts</BackLink>
        {post && (
          <Article>
            <PostMeta>
              <span>{formatDate(post.date)}</span>
              <span>{post.readingMinutes} min read</span>
              {post.tags.length > 0 && <span>{post.tags.join(', ')}</span>}
            </PostMeta>
            <ArticleTitle>
              {post.title}
              {post.draft && <DraftBadge>DRAFT</DraftBadge>}
            </ArticleTitle>
            <Prose>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.body}
              </ReactMarkdown>
            </Prose>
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
