import styled, { keyframes } from 'styled-components';

import img from '../../assets/images/buddy-and-me.webp';
import apeImg from '../../assets/images/ape-turntable.webp';
import touchCursor from '../../assets/images/touch.svg';

import { colors, fonts, media, nightScope } from 'theme';
export const AboutContainer = styled.main.attrs({ id: 'main' })`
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
  .about-body {
    width: 100%;
    display: flow-root; /* contains the floated picture */
  }
  .columns.is-variable.about-cols {
    clear: both;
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
      font-family: ${fonts.title};
      font-weight: 600;
      color: ${colors.primaryText};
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
      color: ${colors.primaryText};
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

/* The source picture holds three views of the same character side by side
   (turned left, facing front, turned right). Each frame below shows one third
   of it, and the frames cross-fade left, front, right, front to look like a
   turntable. */
const turn = keyframes`
  0%, 21%, 100% { opacity: 1; }
  29%, 96% { opacity: 0; }
`;
const turnFront = keyframes`
  0%, 21%, 100% { opacity: 0; }
  29%, 46% { opacity: 1; }
  54%, 71% { opacity: 0; }
  79%, 96% { opacity: 1; }
`;
const turnRight = keyframes`
  0%, 46%, 79%, 100% { opacity: 0; }
  54%, 71% { opacity: 1; }
`;
const bob = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

export const ProfileImage = styled.div`
  position: relative;
  float: right; /* the text wraps around it */
  width: 280px;
  margin: 0.25rem 0 1rem 2.5rem;
  aspect-ratio: 448 / 756; /* one third of the 1344 x 756 source */
  /* The picture has a transparent backdrop; only the cropped waist needs a fade */
  -webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent);
  mask-image: linear-gradient(to bottom, #000 82%, transparent);
  animation: ${bob} 5s ease-in-out infinite;
  ${media.mobile} {
    float: none; /* no room to wrap on a phone: centre it between paragraphs */
    width: 240px;
    margin: 1rem auto;
  }
  span {
    position: absolute;
    inset: 0;
    background: url(${apeImg}) no-repeat;
    background-size: 300% 100%;
    opacity: 0;
    animation-duration: 8s;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
  }
  .turn-left {
    background-position: 0 0;
    opacity: 1;
    animation-name: ${turn};
  }
  .turn-front {
    background-position: 50% 0;
    animation-name: ${turnFront};
  }
  .turn-right {
    background-position: 100% 0;
    animation-name: ${turnRight};
  }
  @media (prefers-reduced-motion: reduce) {
    animation: none;
    span {
      animation: none;
    }
    .turn-left {
      opacity: 0;
    }
    .turn-front {
      opacity: 1;
    }
  }
`;

export const HowIWork = styled.div`
  width: 100%;
  margin: 1.5rem 0 2.5rem;
  h2 {
    font-family: ${fonts.title};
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
      color: ${colors.primaryText};
    }
    strong {
      font-size: 1.05em;
      color: ${colors.white};
      font-family: ${fonts.bodyLight};
      font-weight: normal;
    }
  }
`;
