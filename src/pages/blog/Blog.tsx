import React, { FunctionComponent, useEffect, useState } from 'react';
import PageSeo from 'components/seo/PageSeo';
import { SubTitle } from 'components/typography/SubTitle';
import { WorkPage, Inner, PageTitle, Intro } from '../work/Work.style';
import { loadPosts, formatDate, Post } from 'lib/posts';
import {
  PostList,
  PostItem,
  PostMeta,
  PostTitle,
  PostSummary,
  DraftBadge,
} from './Blog.style';

const Blog: FunctionComponent = () => {
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    loadPosts().then(setPosts, () => setPosts([]));
  }, []);

  return (
    <WorkPage>
      <PageSeo path="/blog" />
      <Inner>
        <SubTitle className="animated slideInLeft">notes and ideas</SubTitle>
        <PageTitle className="animated slideInLeft">Blog</PageTitle>
        <Intro className="animated slideInUp">
          Short write-ups on design, front-end code and building for e-commerce.
        </Intro>

        {posts === null && <Intro>Loading…</Intro>}
        {posts !== null && posts.length === 0 && (
          <Intro>The first post is on its way. Check back soon.</Intro>
        )}
        {posts !== null && posts.length > 0 && (
          <PostList>
            {posts.map(post => (
              <PostItem key={post.slug} to={`/blog/${post.slug}`}>
                <PostMeta>
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readingMinutes} min read</span>
                  {post.tags.length > 0 && <span>{post.tags.join(', ')}</span>}
                </PostMeta>
                <PostTitle>
                  {post.title}
                  {post.draft && <DraftBadge>DRAFT</DraftBadge>}
                </PostTitle>
                <PostSummary>{post.summary}</PostSummary>
              </PostItem>
            ))}
          </PostList>
        )}
      </Inner>
    </WorkPage>
  );
};

export default Blog;
