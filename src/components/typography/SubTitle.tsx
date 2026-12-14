import styled from 'styled-components';

import { colors, fonts, media } from 'theme';
export const SubTitle = styled.h3`
  top: 25%;
  font-family: ${fonts.bodyMedium};
  font-size: 0.8rem;
  line-height: 5;
  text-transform: uppercase;
  letter-spacing: 0.3rem;
  color: ${colors.white};
  margin-top: 0;
  margin-bottom: 1rem;
  padding-left: 55px;
  position: relative;
  &:before {
    content: '';
    display: block;
    background-color: ${colors.primaryTint};
    width: 40px;
    height: 1px;
    position: absolute;
    left: 0;
    top: 50%;
  }

  ${media.tabletUp} {
    font-size: 0.8rem;
  }

  ${media.mobile} {
    padding-left: 0;
    &:before {
      display: none;
    }
  }
`;
