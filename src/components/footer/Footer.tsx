import * as React from 'react';
import { Link } from 'react-router-dom';
import { MenuFooter } from './Footer.style';

export interface IFooterProps {}

export default class Footer extends React.Component<IFooterProps, any> {
  public render() {
    return (
      <>
        <MenuFooter>
          Copyright MadLabDesign {new Date().getFullYear()} Design by MadLab Design
          <br />
          <Link to="/privacy">Privacy policy</Link>
          <br />
          <small>Version {__BUILD_VERSION__}</small>
        </MenuFooter>
      </>
    );
  }
}
