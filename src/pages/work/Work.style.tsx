import styled from 'styled-components';
import { Link } from 'react-router-dom';

import { colors, fonts, media } from 'theme';
export const WorkPage = styled.main.attrs({ id: 'main' })`
  background-color: ${colors.black};
  color: ${colors.white};
  min-height: 100vh;
  width: 100%;
  padding: 7rem 1.5rem 5rem;
  box-sizing: border-box;
  overflow-x: hidden;
  ${media.mobile} {
    padding: 6rem 1.25rem 4rem;
  }
  ${media.tabletUp} {
    padding: 8rem 3rem 6rem;
  }
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const PageTitle = styled.h1`
  font-family: ${fonts.display};
  font-size: 3rem;
  letter-spacing: 0.1rem;
  margin: 0 0 0.8rem;
  overflow-wrap: anywhere;
  ${media.mobile} {
    font-size: 2.3rem;
    line-height: 1.15;
  }
  ${media.tabletUp} {
    font-size: 4rem;
  }
`;

export const Intro = styled.p`
  font-family: ${fonts.bodyLight};
  font-size: 1.2rem;
  line-height: 1.5;
  max-width: 640px;
  color: ${colors.whiteLight};
  margin-bottom: 3.5rem;
  ${media.mobile} {
    font-size: 1.05rem;
    margin-bottom: 2.5rem;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 2.5rem 2rem;
`;

export const Cover = styled.div<{ colors: [string, string]; image?: string }>`
  width: 100%;
  aspect-ratio: 4 / 3;
  background: ${({ image, colors }) =>
    image
      ? `center / cover no-repeat url(${image})`
      : `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`};
  transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
`;

export const CoverFrame = styled.div`
  overflow: hidden;
  transition: box-shadow 0.4s;
  border-bottom: 2px solid ${colors.primary};
`;

export const Card = styled(Link)`
  display: block;
  color: inherit;
  text-decoration: none;
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  &:hover {
    transform: translateY(-6px);
  }
  &:hover ${Cover} {
    transform: scale(1.05);
  }
  &:hover ${CoverFrame} {
    box-shadow: 0 1rem 2rem -1rem rgba(236, 0, 140, 0.5);
  }
  &:hover h2 {
    color: ${colors.primaryText};
  }
`;

export const CardTitle = styled.h2`
  font-family: ${fonts.title};
  font-size: 1.5rem;
  margin: 1.1rem 0 0.4rem;
  color: ${colors.white};
  transition: color 0.3s;
`;

export const CardText = styled.p`
  font-family: ${fonts.bodyLight};
  font-size: 1rem;
  line-height: 1.5;
  color: ${colors.whiteLight};
  margin: 0.6rem 0 0;
`;

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
  li {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2rem;
    color: ${colors.primaryText};
  }
`;

/* ---------- Case study detail ---------- */

export const BackLink = styled(Link)`
  display: inline-block;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.3rem;
  color: ${colors.whiteLight};
  text-decoration: none;
  margin-bottom: 2.5rem;
  &:hover {
    color: ${colors.primaryText};
  }
`;

export const Lead = styled.p`
  font-family: ${fonts.bodyLight};
  font-size: 1.4rem;
  line-height: 1.5;
  max-width: 760px;
  color: ${colors.whiteLight};
  margin: 0.5rem 0 3rem;
  ${media.mobile} {
    font-size: 1.15rem;
    margin-bottom: 2rem;
  }
`;

export const Hero = styled.div<{ colors: [string, string]; image?: string }>`
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 560px;
  border-bottom: 2px solid ${colors.primary};
  background: ${({ image, colors }) =>
    image
      ? `center / cover no-repeat url(${image})`
      : `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`};
`;

export const Meta = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1.5rem 2rem;
  margin: 2.5rem 0 4rem;
  padding-bottom: 2rem;
  ${media.mobile} {
    grid-template-columns: 1fr 1fr;
    margin: 2rem 0 2.5rem;
  }
  border-bottom: 1px solid ${colors.secondary};
  dt {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.25rem;
    color: ${colors.primaryText};
    margin-bottom: 0.4rem;
  }
  dd {
    margin: 0;
    font-family: ${fonts.bodyLight};
    font-size: 1.05rem;
    line-height: 1.4;
  }
`;

export const Section = styled.section`
  display: grid;
  gap: 1rem 3rem;
  margin-bottom: 4rem;
  @media screen and (min-width: 900px) {
    grid-template-columns: 1fr 2fr;
  }
  h3 {
    font-family: ${fonts.title};
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.3rem;
    color: ${colors.white};
    margin: 0;
  }
  p {
    font-family: ${fonts.bodyLight};
    font-size: 1.15rem;
    line-height: 1.6;
    color: ${colors.whiteLight};
    margin: 0;
    ${media.mobile} {
      font-size: 1.02rem;
    }
  }
  ${media.mobile} {
    margin-bottom: 2.5rem;
  }
`;

export const Steps = styled.ol`
  list-style: none;
  counter-reset: step;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.8rem;
  li {
    counter-increment: step;
    &::before {
      content: '0' counter(step);
      display: block;
      font-size: 0.7rem;
      letter-spacing: 0.3rem;
      color: ${colors.primaryText};
      margin-bottom: 0.4rem;
    }
    h4 {
      font-family: ${fonts.title};
      font-size: 1.3rem;
      margin: 0 0 0.4rem;
      color: ${colors.white};
    }
  }
`;

export const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

export const Metric = styled.div`
  border-left: 2px solid ${colors.primary};
  padding-left: 1rem;
  strong {
    display: block;
    font-family: ${fonts.display};
    font-size: 2.6rem;
    line-height: 1.1;
    color: ${colors.white};
  }
  span {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.15rem;
    color: ${colors.whiteLight};
  }
`;

export const NextLink = styled(Link)`
  display: block;
  margin-top: 5rem;
  padding-top: 2rem;
  border-top: 1px solid ${colors.secondary};
  color: inherit;
  text-decoration: none;
  small {
    display: block;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.3rem;
    color: ${colors.whiteLight};
    margin-bottom: 0.6rem;
  }
  strong {
    font-family: ${fonts.display};
    font-size: 2rem;
    transition: color 0.3s;
    overflow-wrap: anywhere;
    ${media.mobile} {
      font-size: 1.5rem;
    }
  }
  &:hover strong {
    color: ${colors.primaryText};
  }
`;

export const CtaBar = styled.div.attrs({ 'data-sr': '' })`
  margin-top: 5rem;
  text-align: center;
  p {
    font-family: ${fonts.bodyLight};
    font-size: 1.3rem;
    color: ${colors.whiteLight};
    margin-bottom: 1.2rem;
  }
`;
