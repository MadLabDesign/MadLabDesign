import styled from 'styled-components';

import { colors, media } from 'theme';
export const MenuFooter = styled.footer`
  min-height: 50px;
  width: 100%;
  position: fixed;
  z-index: 30; /* above the menu panels and the header (20) */
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.4rem 1rem;
  text-align: center;
  bottom: 0;
  padding: 0.6rem 2rem 0.9rem;
  line-height: 1.5;
  font-size: 10px;
  letter-spacing: 0.04rem;
  ${media.mobile} {
    flex-direction: column; /* three items will not fit in a row on a phone */
    justify-content: center;
    padding: 0.6rem 1rem 0.9rem;
  }

  .home-content__line {
    display: block;
    width: 1px;
    height: 12rem;
    background-color: ${colors.primarySolid};
    position: absolute;
    right: 84px;
    bottom: 0;
  }
`;
