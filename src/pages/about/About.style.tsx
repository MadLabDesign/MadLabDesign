import styled from 'styled-components';

import img from '../../assets/images/about-me-bg.webp';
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
  align-content: center;
  padding: 50px 1rem;

  flex-direction: row;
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
    .first-letter {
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
      .first-letter {
        font-size: 3.2rem;
      }
    }
  }

  ${media.tabletUp} {
    width: 65%;
    padding: 80px 3rem;
    flex-wrap: wrap;
    align-items: center;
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
  background-image: url(${img});
  background-position: center;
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
    color: ${colors.whiteLight};
    font-family: ${fonts.bodyLight};
  }
  ${media.mobile} {
    padding: 5rem 1.5rem 2rem;
    p.intro {
      font-size: 1.2rem;
    }
  }
  ${media.tabletUp} {
    width: 35%;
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
