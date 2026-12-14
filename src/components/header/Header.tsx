import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeaderContainer, MenuTab, Brand } from './Header.style';

// The icon follows the route, so it stays correct on direct visits,
// refreshes and the browser's back/forward buttons.
const Header: React.FunctionComponent = () => {
  const { pathname } = useLocation();
  const menuOpen = pathname.startsWith('/menu');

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
      <Brand to="/" />
    </HeaderContainer>
  );
};

export default Header;
