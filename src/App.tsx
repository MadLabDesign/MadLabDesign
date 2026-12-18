import React, { useEffect, useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router } from 'react-router-dom';
import { theme, colors } from 'theme';
import { ThemeModeProvider } from 'theme/ThemeMode';
import Header from 'components/header/Header';
import Loader from 'components/loader/Loader';
import Analytics from 'components/analytics/Analytics';
import ScrollReveal from 'components/motion/ScrollReveal';
import ScrollProgress from 'components/motion/ScrollProgress';
import Routes from './routes';

/** How long the branded loader shows on first visit. */
const LOADER_MS = 800;

const PageContainer = styled.div`
  height: 100vh;
  height: 100dvh;
`;

/** Lets keyboard users jump past the header. Shows only while focused. */
const SkipLink = styled.a`
  position: fixed;
  top: 0.5rem;
  left: 0.5rem;
  z-index: 100;
  padding: 0.6rem 1rem;
  background: ${colors.primarySolid};
  color: ${colors.onPrimary};
  font-size: 14px;
  text-decoration: none;
  transform: translateY(-300%);
  &:focus {
    transform: none;
  }
`;

const skipToMain = (event: React.MouseEvent<HTMLAnchorElement>) => {
  const main = document.querySelector<HTMLElement>('main');
  if (!main) return;
  event.preventDefault();
  main.setAttribute('tabindex', '-1');
  main.focus();
};

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), LOADER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeModeProvider>
      <ThemeProvider theme={theme}>
        <Loader loading={loading}>
          <Router>
            <PageContainer>
              <SkipLink href="#main" onClick={skipToMain}>
                Skip to content
              </SkipLink>
              <Header />
              <ScrollProgress />
              <ScrollReveal />
              <Routes />
              <Analytics />
            </PageContainer>
          </Router>
        </Loader>
      </ThemeProvider>
    </ThemeModeProvider>
  );
};

export default App;
