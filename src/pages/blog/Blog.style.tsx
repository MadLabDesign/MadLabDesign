import styled from 'styled-components';
import { Link } from 'react-router-dom';

import { colors, fonts, media } from 'theme';
export const PostList = styled.div`
  display: grid;
  gap: 0;
  max-width: 820px;
`;

export const PostItem = styled(Link)`
  display: block;
  padding: 2rem 0;
  border-top: 1px solid ${colors.secondary};
  color: inherit;
  text-decoration: none;
  &:last-child {
    border-bottom: 1px solid ${colors.secondary};
  }
  position: relative;
  transition: padding-left 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 0;
    height: 1px;
    width: 100%;
    background: ${colors.primary};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  &:hover,
  &:focus-visible {
    padding-left: 1rem;
    &::before {
      transform: scaleX(1);
    }
  }
  &:hover h2 {
    color: ${colors.primaryText};
  }
`;

export const PostMeta = styled.p`
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.2rem;
  color: ${colors.whiteLight};
  margin: 0 0 0.6rem;
  span + span::before {
    content: '·';
    margin: 0 0.6rem;
  }
  ${media.mobile} {
    letter-spacing: 0.12rem;
  }
`;

export const PostTitle = styled.h2`
  font-family: ${fonts.display};
  font-size: 1.8rem;
  line-height: 1.25;
  margin: 0 0 0.6rem;
  color: ${colors.white};
  transition: color 0.3s;
  overflow-wrap: anywhere;
  ${media.mobile} {
    font-size: 1.45rem;
  }
`;

export const PostSummary = styled.p`
  font-family: ${fonts.bodyLight};
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${colors.whiteLight};
  margin: 0;
`;

export const DraftBadge = styled.span`
  display: inline-block;
  margin-left: 0.8rem;
  padding: 0.1rem 0.5rem;
  font-size: 0.65rem;
  letter-spacing: 0.15rem;
  border: 1px solid ${colors.primary};
  color: ${colors.primaryText};
  vertical-align: middle;
`;

export const Article = styled.article`
  width: 100%;
`;

export const ArticleTitle = styled.h1`
  font-family: ${fonts.display};
  font-size: 2.4rem;
  line-height: 1.2;
  margin: 0.5rem 0 1.5rem;
  overflow-wrap: anywhere;
  ${media.mobile} {
    font-size: 1.9rem;
  }
  ${media.tabletUp} {
    font-size: 3.2rem;
  }
`;

/* Styles for the rendered Markdown */
export const Prose = styled.div`
  font-family: ${fonts.bodyLight};
  font-size: 1.15rem;
  line-height: 1.75;
  color: ${colors.whiteBody};
  overflow-wrap: break-word;
  ${media.mobile} {
    font-size: 1.05rem;
    line-height: 1.7;
    h2 {
      font-size: 1.45rem;
    }
    table {
      display: block;
      overflow-x: auto;
    }
  }
  h2,
  h3,
  h4 {
    font-family: ${fonts.title};
    color: ${colors.white};
    line-height: 1.3;
    margin: 2.5rem 0 0.8rem;
  }
  h2 {
    font-size: 1.7rem;
  }
  h3 {
    font-size: 1.3rem;
  }
  p,
  ul,
  ol,
  blockquote,
  pre,
  table {
    margin: 0 0 1.4rem;
  }
  a {
    color: ${colors.primaryText};
    text-decoration: underline;
  }
  strong {
    color: ${colors.white};
  }
  ul,
  ol {
    padding-left: 1.4rem;
  }
  ul {
    list-style: disc;
  }
  ol {
    list-style: decimal;
  }
  li {
    margin-bottom: 0.4rem;
  }
  blockquote {
    border-left: 3px solid ${colors.primary};
    padding-left: 1.2rem;
    color: ${colors.whiteLight};
    font-style: italic;
  }
  code {
    font-family: ${fonts.mono};
    font-size: 0.9em;
    background: ${colors.whiteWash};
    padding: 0.1em 0.4em;
    border-radius: 3px;
  }
  pre {
    background: ${colors.codeBackground};
    border: 1px solid ${colors.secondary};
    padding: 1rem 1.2rem;
    overflow-x: auto;
    line-height: 1.5;
    code {
      background: none;
      padding: 0;
    }
  }
  img {
    max-width: 100%;
    height: auto;
  }
  hr {
    border: 0;
    border-top: 1px solid ${colors.secondary};
    margin: 2.5rem 0;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th,
  td {
    border: 1px solid ${colors.secondary};
    padding: 0.5rem 0.8rem;
    text-align: left;
  }
`;

export const ShareBar = styled.div`
  margin-top: 3.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid ${colors.secondary};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  p {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.2rem;
    color: ${colors.whiteLight};
    margin: 0 0.6rem 0 0;
  }
  a,
  button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.6rem;
    height: 2.6rem;
    padding: 0;
    color: ${colors.white};
    background: transparent;
    border: 0;
    cursor: pointer;
    text-decoration: none;
    transition: color 0.3s;
    svg {
      width: 1.4rem;
      height: 1.4rem;
      fill: currentColor;
    }
    &::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: calc(100% + 0.6rem);
      left: 50%;
      transform: translateX(-50%);
      padding: 0.35rem 0.7rem;
      white-space: nowrap;
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.15rem;
      color: ${colors.white};
      background: ${colors.secondary};
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s;
    }
    &:hover,
    &:focus-visible {
      color: ${colors.primaryText};
    }
    &:focus-visible {
      outline: 2px solid ${colors.primary};
      outline-offset: 2px;
    }
    &:hover::after,
    &:focus-visible::after {
      opacity: 1;
    }
  }
`;

export const RelatedWork = styled.aside`
  margin-top: 3.5rem;
  padding: 1.5rem;
  border: 1px solid ${colors.secondary};
  p {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.2rem;
    color: ${colors.whiteLight};
    margin: 0 0 0.6rem;
  }
  a {
    display: block;
    color: ${colors.white};
    font-size: 1.2rem;
    line-height: 1.4;
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
  a:hover,
  a:focus-visible {
    color: ${colors.primaryText};
  }
  span {
    display: block;
    margin-top: 0.5rem;
    color: ${colors.whiteLight};
  }
`;
