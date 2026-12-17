import styled from 'styled-components';
import { slideInLeft, slideOutLeft } from '../../components/slider/Slider';

import { colors, fonts, media } from 'theme';
export const HomePage = styled.main.attrs({ id: 'main' })`
  position: relative;
  min-height: 100vh;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  color: ${colors.white};
  flex-wrap: wrap;
  width: 100%;

  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  ${media.tabletDown} {
    background-size: cover;
    flex-direction: column;
    justify-content: center;
  }
  ${media.mobile} {
    padding-top: 5rem; /* clear the fixed header */
    padding-bottom: 1.5rem;
    /* Lock to exactly one screen (dvh ignores the collapsing browser bar) so
       the page never scrolls. Spacing below is tuned to fit small phones. */
    flex-wrap: nowrap;
    height: 100vh;
    height: 100dvh;
    min-height: 0;
    overflow: hidden;
    /* Heading copy at the top, blurb at the bottom, mascot clear in between */
    justify-content: flex-start; /* blurb is pushed down by margin-top: auto */
  }

  &.page-enter {
    animation: ${slideInLeft} 1s forwards;
  }
  &.page-exit {
    animation: ${slideOutLeft} 1s forwards;
  }

  h3 {
    ${media.mobile} {
      padding: 0 1rem;
      line-height: 1.9;
      margin-bottom: 0.5rem;
      font-size: 0.7rem;
      letter-spacing: 0.12rem;
    }
  }

  .background__copy {
    opacity: 0.3;
  }

  .content__title {
    top: 10%;
    font-family: ${fonts.title};
    font-size: 1.8rem;
    font-weight: 600;
    mix-blend-mode: var(--blend-title);
    line-height: 1.4;
    text-transform: uppercase;
    margin: 1rem 0 6rem;
    ${media.mobile} {
      margin: 0;
    }
    z-index: 1;
    text-align: center;
    color: ${colors.white};
    position: relative;
    letter-spacing: 0.2rem;
    span {
      color: ${colors.primaryText};
    }
    ${media.mobile} {
      font-size: clamp(1.1rem, 5.5vw, 1.5rem);
      letter-spacing: 0.1rem;
      padding: 0 1rem;
      overflow-wrap: break-word;
    }
  }

  ${media.tabletUp} {
    flex-direction: row;
    justify-content: flex-start;
    padding: 0 3rem;
    flex-wrap: nowrap;
    justify-content: space-between;
    .content__title {
      font-size: 2.4rem;
      text-align: left;
      max-width: 600px;
      margin: 0;
    }
  }
`;

export const HomeLeftContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  min-height: 100%;
  flex-wrap: wrap;
  min-width: 65%;
  position: relative;
  z-index: 1; /* keep the heading above the fixed mascot */
  ${media.tabletDown} {
    min-height: auto;
    text-align: center;
  }
  ${media.tabletUp} {
    padding-bottom: 6rem; /* leave room for the stats row below the headline */
  }
  ${media.mobile} {
    min-width: 0;
    width: 100%;
    justify-content: center;
  }
`;

export const HomeStats = styled.ul`
  display: flex;
  gap: 2.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  z-index: 1;
  text-shadow: 0 0 8px ${colors.black}, 0 0 16px ${colors.black};
  ${media.tabletDown} {
    justify-content: center;
    gap: 1.5rem;
    margin-top: 0.8rem;
  }
  ${media.mobile} {
    gap: 0.5rem;
    width: 100%;
    padding: 0 1.25rem;
    margin: auto 0 0.8rem; /* pushes stats and the blurb to the bottom */
  }
  ${media.tabletUp} {
    position: absolute;
    left: 3rem;
    bottom: 3rem;
  }
  li {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    ${media.tabletDown} {
      align-items: center;
      text-align: center;
    }
    ${media.mobile} {
      flex: 1;
    }
  }
  strong {
    font-family: \${fonts.body};
    font-weight: normal;
    font-size: 1.4rem;
    line-height: 1.1;
    color: \${colors.primaryText};
    white-space: nowrap;
    ${media.mobile} {
      font-size: 1.05rem;
    }
  }
  span {
    font-family: \${fonts.bodyLight};
    font-size: 0.7rem;
    letter-spacing: 0.1rem;
    text-transform: uppercase;
    color: \${colors.whiteLight};
    white-space: nowrap;
    ${media.mobile} {
      font-size: 0.6rem;
      letter-spacing: 0.06rem;
      white-space: normal;
    }
  }
`;

export const HomeRightContainer = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  flex-direction: row;
  min-height: 100%;
  flex-wrap: wrap;
  z-index: 1;
  padding-bottom: 3rem;
  padding-right: 3rem;
  text-align: right;
  ${media.tabletDown} {
    min-height: auto;
    text-align: center;
    padding: 0.8rem;
  }
  ${media.mobile} {
    padding: 0 1.25rem;
  }
  .hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    justify-content: flex-end;
    clear: both;
    padding-top: 1rem;
    ${media.tabletDown} {
      justify-content: center;
    }
    ${media.mobile} {
      padding-top: 0.6rem;
      gap: 0.75rem; /* two buttons and the CV link share one row on a phone */
      flex-wrap: nowrap;
      align-items: center;
      button {
        padding: 6px 16px;
        font-size: 14px;
        height: auto;
      }
    }
    .cv-link {
      flex-basis: 100%; /* sits on its own line under the buttons */
      font-family: ${fonts.bodyMedium};
      font-size: 0.8rem;
      letter-spacing: 0.1rem;
      text-transform: uppercase;
      text-decoration: underline;
      text-underline-offset: 5px;
      text-shadow: 0 0 8px ${colors.black}, 0 0 16px ${colors.black};
      color: ${colors.white};
      transition: color 0.2s;
      ${media.tabletDown} {
        text-align: center;
      }
      ${media.mobile} {
        flex-basis: auto;
        font-size: 0.7rem;
        letter-spacing: 0.06rem;
        white-space: nowrap;
      }
      &:hover,
      &:focus-visible {
        color: ${colors.primaryText};
      }
    }
  }
  .desc {
    display: block;
    max-width: 500px;
    float: right;
    font-family: ${fonts.bodyLight};
    font-size: 1rem;
    line-height: 1.8em;
    z-index: 1;
    color: ${colors.whiteLight};
    text-shadow: 0 0 8px ${colors.black}, 0 0 16px ${colors.black};
    ${media.tabletDown} {
      text-align: center;
      font-size: 0.8rem;
      float: none;
      color: ${colors.white};
      text-shadow: 0 0 6px ${colors.black}, 0 0 12px ${colors.black};
    }
    ${media.mobile} {
      line-height: 1.6 !important;
      font-size: clamp(0.72rem, 3.3vw, 0.85rem);
    }
  }
`;
