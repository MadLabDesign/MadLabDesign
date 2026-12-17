import styled from 'styled-components';
import { Button } from 'antd';

import { colors } from 'theme';
export const Buttons = styled(Button)`
  cursor: pointer;
  padding: 10px 40px;
  border: 1px solid ${colors.buttonBorder};
  border-radius: 4px;
  background-color: ${colors.button};
  box-shadow: 0 4px 8px -2px ${colors.shadowSoft};
  color: ${colors.onPrimary};
  font-size: 16px;
  transition: all 200ms ease-in-out;
  &:focus {
    background-color: ${colors.buttonFocus};
  }
  &:focus:not(:focus-visible) {
    outline: none;
  }
  &:hover {
    background-color: ${colors.buttonHover};
    box-shadow: 0 6px 16px 0 ${colors.shadowSoft};
  }
  &:active {
    background-color: ${colors.buttonActive};
  }

  &.ripple {
    position: relative;
    overflow: hidden;
    transform: translate3d(0, 0, 0);
  }

  &.ripple:after {
    content: '';
    display: block;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    pointer-events: none;
    background-image: radial-gradient(
      circle,
      ${colors.white} 10%,
      transparent 10.01%
    );
    background-repeat: no-repeat;
    background-position: 50%;
    transform: scale(10, 10);
    opacity: 0;
    transition: transform 0.5s, opacity 1s;
  }

  &.ripple:active:after {
    transform: scale(0, 0);
    opacity: 0.3;
    transition: 0s;
  }
`;
