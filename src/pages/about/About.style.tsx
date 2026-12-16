import styled, { keyframes } from 'styled-components';

import img from '../../assets/images/buddy-and-me.jpg';
import meImg from '../../assets/images/me-bw.webp';
import meImgActive from '../../assets/images/me-bw-hover.webp';
import touchCursor from '../../assets/images/touch.svg';

import { colors, fonts, media, nightScope } from 'theme';
export const AboutContainer = styled.div`
  background-color: ${colors.black};
  display: block;
  flex-direction: column;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: ${colors.white};
  width: 100%;
  ${media.tabletUp} {
    display: flex;
    flex-direction: row;
    min-height: 100vh;
    height: 100%;
    overflow: hidden;
  }
`;

export const AboutRight = styled.section`
  background-color: ${colors.black};
  min-height: 100vh;
  height: 100%;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  /* flex-start, not center: the page is taller than the screen, and centred
     overflow would cut off the top of the text */
  align-content: flex-start;
  padding: 50px 1rem;

  flex-direction: row;
  /* Space between the two text columns */
  .columns.is-variable.about-cols {
    --columnGap: 0.25rem;
    ${media.tabletUp} {
      --columnGap: 2rem;
    }
  }
  p {
    font-size: 1rem;
    color: ${colors.whiteLight};
    letter-spacing: 0.1rem;
    font-family: ${fonts.bodyLight};
    padding-bottom: 0.8rem;
    line-height: 1;
    text-align: justify;
    strong {
      font-size: 1.4rem;
      line-height: 1;
      color: ${colors.white};
      font-family: ${fonts.bodyLight};
      font-weight: normal;
    }
    &.drop-cap::first-letter {
      font-family: ${fonts.displayRegular};
      color: ${colors.primary};
      font-size: 70px;
      line-height: 1;
    }
    ${media.mobile} {
      text-align: left;
      line-height: 1.7;
      letter-spacing: 0.03rem;
      strong {
        font-size: 1.05em;
        line-height: 1.7;
      }
      &.drop-cap::first-letter {
        font-size: 3.2rem;
      }
    }
  }

  ${media.tabletUp} {
    width: 65%;
    padding: 80px 3rem;
    flex-wrap: wrap;
    align-items: flex-start;
    min-height: auto;
    margin-top: 2rem;
    overflow: -moz-scrollbars-none !important;
    overflow-y: scroll;
    -ms-overflow-style: none !important;
    cursor: url(${touchCursor}) 17 17, auto;
    ::-webkit-scrollbar {
      display: none !important;
    }
  }
`;

export const AboutLeft = styled.section`
  ${nightScope}
  /* Dark wash over the photo so the heading stays readable */
  background-image: linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.8)),
    url(${img});
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-color: ${colors.black};
  height: 100vh;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  padding: 0.8rem 3rem;
  p.intro {
    font-size: 1.4rem;
    line-height: 1.5 !important;
    margin-bottom: 0.8em;
    clear: both;
    color: #ffffff;
    text-shadow: 0 1px 8px rgba(0, 0, 0, 0.8);
    font-family: ${fonts.bodyLight};
  }
  ${media.mobile} {
    padding: 5rem 1.5rem 2rem;
    /* Full screen height (dvh follows the mobile browser bar) */
    height: 100vh;
    height: 100dvh;
    min-height: 0;
    position: relative;
    p.intro {
      font-size: 1.2rem;
    }
  }
  ${media.tabletUp} {
    width: 35%;
  }
`;

const nudge = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(0.5rem); }
`;

/** Phones only: chevron at the bottom of the hero that scrolls to the next section */
export const ScrollDown = styled.button`
  display: none;
  ${media.mobile} {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    left: 50%;
    bottom: 1.5rem;
    transform: translateX(-50%);
    width: 3rem;
    height: 3rem;
    padding: 0;
    border: 0;
    background: transparent;
    color: ${colors.white};
    cursor: pointer;
    svg {
      width: 2rem;
      height: 2rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      animation: ${nudge} 1.6s ease-in-out infinite;
      filter: drop-shadow(0 1px 6px rgba(0, 0, 0, 0.8));
    }
    &:hover,
    &:focus-visible {
      color: ${colors.primary};
    }
    &:focus-visible {
      outline: 2px solid ${colors.primary};
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      svg {
        animation: none;
      }
    }
  }
`;

export const ProfileImage = styled.div`
  display: flex;
  position: relative;
  min-width: 100%;
  min-height: 300px;
  background-image: url(${meImg});
  background-position: center top;
  background-size: contain;
  background-repeat: no-repeat;
  transition: all 300ms ease-in-out;
  &:hover {
    background-image: url(${meImgActive});
  }
`;

export const HowIWork = styled.div`
  width: 100%;
  margin-top: 2.5rem;
  h2 {
    font-family: ${fonts.body};
    font-size: 1.6rem;
    text-transform: uppercase;
    letter-spacing: 0.2rem;
    color: ${colors.white};
    margin-bottom: 0.5rem;
  }
  .how-intro {
    padding-bottom: 1rem;
  }
  ol {
    list-style: none;
    counter-reset: step;
    margin: 0;
    padding: 0;
  }
  li {
    counter-increment: step;
    position: relative;
    padding: 0 0 1rem 2.6rem;
    font-size: 1rem;
    line-height: 1.7;
    letter-spacing: 0.05rem;
    color: ${colors.whiteLight};
    font-family: ${fonts.bodyLight};
    &::before {
      content: counter(step);
      position: absolute;
      left: 0;
      top: 0.1rem;
      width: 1.8rem;
      height: 1.8rem;
      border: 1px solid ${colors.primary};
      border-radius: 50%;
      text-align: center;
      line-height: 1.7rem;
      font-size: 0.85rem;
      color: ${colors.primary};
    }
    strong {
      font-size: 1.05em;
      color: ${colors.white};
      font-family: ${fonts.bodyLight};
      font-weight: normal;
    }
  }
`;
