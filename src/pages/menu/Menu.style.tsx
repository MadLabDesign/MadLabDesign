import styled from 'styled-components';
import * as Slider from '../../components/slider/Slider';

import { colors, fonts, media } from 'theme';
export const MenuContainer = styled.main.attrs({ id: 'main' })`
  position: relative;
  height: 100vh;
  height: 100dvh; /* mobile browsers: ignore the collapsing address bar */
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  overflow: hidden;
  color: ${colors.white};
  overflow: hidden;

  /* Background panel: slides in from the left, with a pink leading edge */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: ${colors.black};
    box-shadow: 6px 0 0 ${colors.primary};
    animation: ${Slider.slideInLeft} 0.7s cubic-bezier(0.77, 0, 0.175, 1) both;
  }
  > section {
    position: relative;
    z-index: 1;
  }

  &.page-enter {
    animation: ${Slider.slideInLeft} 1s forwards;
  }
  &.page-exit {
    animation: ${Slider.slideOutLeft} 1s forwards;
  }

  nav {
    flex: 0 0 auto; /* never narrower than the widest link */
  }
  ul {
    margin-top: 15px;
    margin-left: 10%;
    position: relative;
    ${media.mobile} {
      margin-left: 0;
    }
  }
  ul li {
    white-space: nowrap; /* keep each link on the same line as its number */
    animation-delay: 0.3s;
    counter-increment: li;
    &:before {
      position: relative;
      top: -2rem;
      left: -10px;
      font-family: ${fonts.title};
      font-weight: 600;
      font-style: normal;
      content: '0' counter(li);
      transition: color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
      color: ${colors.whiteLight};
      font-size: 0.7142857143rem;
      letter-spacing: 0.36em;
      @media (max-height: 600px) {
        top: -0.9rem;
      }
    }
  }
  ul li a {
    padding-top: 13px;
    position: relative;
    padding-bottom: 13px;
    font-family: ${fonts.title};
    font-weight: 500;
    font-style: normal;
    display: inline-block;
    transition: color 0.6s cubic-bezier(0.165, 0.84, 0.44, 0.4);
    color: ${colors.whiteLight};
    font-size: 4.2857142857rem;
    letter-spacing: 0.02em;
    line-height: 0.92;
    text-decoration: none;
    ${media.tabletDown} {
      font-size: 3rem;
    }
    ${media.mobile} {
      color: ${colors.white};
      font-size: clamp(2.2rem, 11vw, 3rem);
      padding-top: 10px;
      padding-bottom: 10px;
    }
    @media (max-height: 600px) {
      font-size: 2rem;
      padding-top: 6px;
      padding-bottom: 6px;
    }

    &.effect-underline:after {
      content: '';
      position: absolute;
      right: 0px;
      left: 0;
      display: inline-block;
      height: 1em;
      width: 100vw;
      border-bottom: 1px solid;
      margin-top: 5px;
      opacity: 0;
      -webkit-transition: opacity 0.5s, -webkit-transform 0.55s;
      transition: opacity 0.5s, transform 0.55s;
      -webkit-transform: scale(0, 1);
      transform: scale(0, 1);
    }

    &.effect-underline:hover:after {
      opacity: 1;
      -webkit-transform: scale(1);
      transform: scale(1);
    }
    &:hover {
      color: ${colors.primaryText};
    }
  }
`;

export const MenuRight = styled.section`
  min-height: 100vh;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 3rem 0;
  overflow: scroll;
  flex-direction: row;
  ${media.mobile} {
    display: none; /* empty decorative panel: nothing to show on phones */
  }

  ${media.tabletUp} {
    width: 55%;
    padding: 0.8rem 3rem;
    flex-direction: row;
    height: 100vh;
  }
`;

export const MenuLeft = styled.section`
  height: 100vh;
  height: 100dvh;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  padding: 0.8rem 3rem;
  h1 {
    font-family: ${fonts.display};
    font-size: 4rem;
    letter-spacing: 0.1rem;
    margin-bottom: 0.8rem;
    width: 100%;
  }
  p.intro {
    font-size: 1.4rem;
    line-height: 1.5 !important;
    margin-bottom: 0.8em;
    clear: both;
    color: ${colors.whiteLight};
    font-family: ${fonts.bodyLight};
  }
  ${media.mobile} {
    padding: 5rem 1.5rem 4rem 2.5rem;
    overflow-y: auto; /* short screens: let the list scroll rather than clip */
    align-items: flex-start;
    align-content: center;
  }
  ${media.tabletUp} {
    width: 45%;
  }
`;
