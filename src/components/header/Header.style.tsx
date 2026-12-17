import styled from 'styled-components';
import img from '../../assets/images/logo.svg';
import imgDay from '../../assets/images/logo-day.svg';
import { Link } from 'react-router-dom';
import { colors, fonts, media } from 'theme';
export const HeaderContainer = styled.div`
  padding: 0.8rem;
  position: fixed;
  width: 100vw;
  display: flex;
  height: fit-content;
  z-index: 20;
  align-items: center;
  background: transparent;
  justify-content: space-between;
  ${media.tabletUp} {
    padding: 0.8rem 1rem 0.8rem 3rem;
  }
  /* Soft band behind the header so page text never prints through the nav.
     It sits behind the header items and lets clicks through. */
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 -1.25rem 0;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      ${colors.black} 55%,
      transparent
    );
  }
`;

export const MenuTab = styled.div`
  .hide {
    display: none;
  }
  .show {
    display: block;
  }
  .info-toggle {
    z-index: 502;

    font-family: ${fonts.bodyMedium};
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.3rem;
    color: ${colors.white};
    height: 42px;
    top: 15px;
    width: 42px;
    line-height: 42px;
    position: absolute;
    -webkit-transition: all 0.5s ease-in-out;
    transition: all 0.5s ease-in-out;
  }

  .info-toggle:hover,
  .info-toggle:focus {
    color: ${colors.white};
  }

  .info-menu-icon {
    display: block;
    width: 20px;
    height: 1px;
    margin-top: -1px;
    position: absolute;
    left: 0.65rem;
    top: 0;
    right: auto;
    bottom: auto;
    background-color: ${colors.primary};
    -webkit-transition: background 0.2s ease-in-out;
    transition: background 0.2s ease-in-out;
  }

  .info-menu-icon::before,
  .info-menu-icon::after {
    content: '';
    width: 100%;
    height: 100%;
    background-color: inherit;
    position: absolute;
    left: 0;
    -webkit-transition-duration: 0.2s, 0.2s;
    transition-duration: 0.2s, 0.2s;
    -webkit-transition-delay: 0.2s, 0s;
    transition-delay: 0.2s, 0s;
  }

  .info-menu-icon::before {
    top: -7px;
    -webkit-transition-property: top, transform;
    transition-property: top, transform;
  }

  .info-menu-icon::after {
    bottom: -7px;
    -webkit-transition-property: bottom, transform;
    transition-property: bottom, transform;
  }

  .info-is-visible .info-menu-icon {
    background-color: ${colors.primaryFade};
  }

  .info-is-visible .info-menu-icon::before,
  .info-is-visible .info-menu-icon::after {
    background-color: ${colors.primary};
    -webkit-transition-delay: 0s, 0.2s;
    transition-delay: 0s, 0.2s;
  }

  .info-is-visible .info-menu-icon::before {
    top: 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .info-is-visible .info-menu-icon::after {
    bottom: 0;
    -webkit-transform: rotate(-45deg);
    -ms-transform: rotate(-45deg);
    transform: rotate(-45deg);
  }
`;

export const HireButton = styled(Link)`
  display: inline-block;
  padding: 0.55rem 1.25rem;
  border-radius: 999px;
  background: ${colors.primary};
  color: ${colors.onPrimary};
  font-family: ${fonts.bodyMedium};
  font-size: 12px;
  line-height: 1;
  letter-spacing: 0.15rem;
  text-transform: uppercase;
  white-space: nowrap;
  transition: background 0.2s;
  &:hover,
  &:focus-visible {
    background: ${colors.buttonHover};
    color: ${colors.onPrimary};
  }
  &:active {
    background: ${colors.buttonActive};
  }
`;

export const HeaderNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-left: auto;
  margin-right: 0.5rem;
  z-index: 10;
  .nav-link {
    display: none; /* phones keep the menu icon; only Hire me shows */
    position: relative;
    padding: 0.4rem 0;
    font-family: ${fonts.bodyMedium};
    font-size: 12px;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    color: ${colors.white};
    transition: color 0.2s;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0.2rem;
      bottom: 0;
      height: 2px;
      background: ${colors.primary};
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.25s;
    }
    &:hover,
    &:focus-visible,
    &.active {
      color: ${colors.primary};
    }
    &:hover::after,
    &:focus-visible::after,
    &.active::after {
      transform: scaleX(1);
    }
  }
  ${media.tabletUp} {
    gap: 2rem;
    margin-right: 1rem;
    .nav-link {
      display: inline-block;
    }
  }
`;

export const Brand = styled(Link)`
  color: ${colors.white};
  position: relative;
  margin: 1rem;
  margin-top: 0.6rem;
  background-image: url(${img});
  html[data-theme='day'] & {
    background-image: url(${imgDay});
  }
  background-size: contain;
  background-repeat: no-repeat;
  width: 100px;
  height: 50px;
  display: inline-block;
  z-index: 10;
  top: 0rem;
  ${media.tabletUp} {
    top: 0em;
  }
`;
