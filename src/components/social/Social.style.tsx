import styled from 'styled-components';

import { colors, fonts, media } from 'theme';
export const SocialList = styled.div`
  .home-social {
    list-style: none;
    font-family: ${fonts.body};
    margin: 0;
    position: fixed;
    bottom: 160px;
    /* Icon column is 36px wide: its centre sits on the pink line (60px in) */
    right: 42px;
    z-index: 99999;
    -webkit-transform: translate3d(0, -50%, 0);
    -ms-transform: translate3d(0, -50%, 0);
    transform: translate3d(0, -50%, 0);
    ${media.tabletDown} {
      display: none;
    }
  }

  .home-social a {
    color: ${colors.whiteLight};
    font-size: 1.2rem;
    -webkit-transition: all 0.5s ease-in-out;
    transition: all 0.5s ease-in-out;
    &:hover {
      color: ${colors.primaryText};
    }
  }

  .home-social li {
    position: relative;
    padding: 0.4rem 0;
  }

  .home-social li a {
    display: block;
    width: 36px;
    height: 36px;
  }

  .home-social i,
  .home-social a > span {
    position: absolute;
    text-align: right;
    top: 9px;
    line-height: 1.4;
    -webkit-transition: all 0.5s ease-in-out;
    transition: all 0.5s ease-in-out;
  }

  .home-social i {
    font-size: 1.35rem;
    top: 0;
    right: 0;
    line-height: 36px;
    text-align: center;
    display: inline-block;
    width: 36px;
    height: 36px;
  }

  .home-social i .anticon {
    display: block;
    line-height: 36px;
  }

  .home-social a > span {
    font-size: 0.8rem;
    color: ${colors.primaryText};
    right: 3rem;
    line-height: 1.5;
    opacity: 0;
    visibility: hidden;
    -webkit-transform: scale(0);
    -ms-transform: scale(0);
    transform: scale(0);
    -webkit-transform-origin: 100% 50%;
    -ms-transform-origin: 100% 50%;
    transform-origin: 100% 50%;
  }

  .home-social a > span::after {
    display: block;
    content: '';
    width: 8px;
    height: 1px;
    background-color: ${colors.whiteFaint};
    position: absolute;
    top: 50%;
    right: -18px;
  }

  .home-social li:hover a > span {
    opacity: 1;
    visibility: visible;
    -webkit-transform: scale(1);
    -ms-transform: scale(1);
    transform: scale(1);
  }
  .home-content__line {
    display: block;
    width: 1px;
    height: 250px;
    background-color: ${colors.primarySolid};
    position: fixed;
    right: 60px;
    bottom: 0;
    ${media.tabletDown} {
      display: none;
    }
  }
`;
