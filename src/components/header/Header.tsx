import * as React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  HeaderContainer,
  MenuTab,
  Brand,
  HeaderNav,
  HireButton,
} from './Header.style';

const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
];

// The icon follows the route, so it stays correct on direct visits,
// refreshes and the browser's back/forward buttons.
const Header: React.FunctionComponent = () => {
  const { pathname } = useLocation();
  const menuOpen = pathname.startsWith('/menu');
  // The home hero has its own Hire me button, so the header nav stays out of the way.
  const showNav = !menuOpen && pathname !== '/';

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
      {showNav && (
        <HeaderNav aria-label="Primary">
          {NAV_LINKS.map(link => (
            <NavLink key={link.to} to={link.to} className="nav-link">
              {link.label}
            </NavLink>
          ))}
          <HireButton to="/contact">Hire me</HireButton>
        </HeaderNav>
      )}
      <Brand to="/" />
    </HeaderContainer>
  );
};

export default Header;
