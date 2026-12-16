import React, { useEffect, useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router } from 'react-router-dom';
import { theme } from 'theme';
import { ThemeModeProvider } from 'theme/ThemeMode';
import Header from 'components/header/Header';
import Loader from 'components/loader/Loader';
import Analytics from 'components/analytics/Analytics';
import Routes from './routes';

/** How long the branded loader shows on first visit. */
const LOADER_MS = 800;

const PageContainer = styled.div`
  height: 100vh;
  height: 100dvh;
`;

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
              <Header />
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
