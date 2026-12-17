import * as React from 'react';
import { Link } from 'react-router-dom';
import { MenuFooter } from './Footer.style';

export interface IFooterProps {}

export default class Footer extends React.Component<IFooterProps, any> {
  public render() {
    return (
      <>
        <MenuFooter>
          <small>Version {__BUILD_VERSION__}</small>
          <span>
            Copyright MadLabDesign {new Date().getFullYear()} Design by MadLab
            Design
          </span>
          <Link to="/privacy">Privacy policy</Link>
        </MenuFooter>
      </>
    );
  }
}
