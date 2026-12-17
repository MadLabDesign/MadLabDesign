import styled from 'styled-components';
import { slideInLeft, slideOutLeft } from '../../components/slider/Slider';

import { colors, media } from 'theme';
export const ContactContainer = styled.main.attrs({ id: 'main' })`
  background-color: ${colors.black};

  color: ${colors.white};
  min-height: fit-content;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: ${colors.white};
  overflow-y: scroll;
  width: 100%;
  padding: 3rem;
  &.page-enter {
    animation: ${slideInLeft} 1s forwards;
  }
  &.page-exit {
    animation: ${slideOutLeft} 1s forwards;
  }
  ${media.tabletDown} {
    padding-top: 4rem;
    min-height: auto;
    text-align: center;
  }
  ${media.mobile} {
    padding: 5rem 0.75rem 2rem;
    justify-content: flex-start;
  }
`;

export const ContactLeftContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  min-height: 100%;
  flex-wrap: wrap;
  width: 50%;
  ${media.tabletDown} {
    min-height: auto;
    text-align: center;
  }
`;

export const ContactRightContainer = styled.div`
  position: relative;
  display: flex;
  width: 50%;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  min-height: 100%;
  flex-wrap: wrap;
  z-index: 1;
  padding-bottom: 3rem;
`;
