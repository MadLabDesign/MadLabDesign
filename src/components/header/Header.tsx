import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HeaderContainer,
  MenuTab,
  Brand,
  HeaderNav,
  HireButton,
} from './Header.style';

// The icon follows the route, so it stays correct on direct visits,
// refreshes and the browser's back/forward buttons.
const Header: React.FunctionComponent = () => {
  const { pathname } = useLocation();
  const menuOpen = pathname.startsWith('/menu');
  // The home hero has its own Hire me button, so the header one stays out of the way.
  const showHire = !menuOpen && pathname !== '/';

  return (
    <HeaderContainer>
      <MenuTab>
        <div className="info-toggle">
          <Link
            to={menuOpen ? '/' : '/menu'}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <div
              className={
                menuOpen ? 'info-is-visible info-toggle' : 'info-toggle'
              }
            >
              <span className="info-menu-icon" />
            </div>
          </Link>
        </div>
      </MenuTab>
      {showHire && (
        <HeaderNav>
          <HireButton to="/contact">Hire me</HireButton>
        </HeaderNav>
      )}
      <Brand to="/" aria-label="MadLab Design, home" />
    </HeaderContainer>
  );
};

export default Header;
