import styled from 'styled-components';

import { colors } from 'theme';
export const MenuFooter = styled.footer`
  min-height: 50px;
  width: 100%;
  position: fixed;
  text-align: center;
  bottom: 0;
  padding: 0.6rem 2rem 0.9rem;
  line-height: 1.5;
  font-size: 10px;
  letter-spacing: 0.04rem;

  .home-content__line {
    display: block;
    width: 1px;
    height: 12rem;
    background-color: ${colors.primary};
    position: absolute;
    right: 84px;
    bottom: 0;
  }
`;
