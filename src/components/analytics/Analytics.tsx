import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { loadAnalytics, trackPageView } from 'lib/analytics';

/** Loads Google Analytics and reports route changes. Must sit inside <Router>. */
const Analytics = (): null => {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      loadAnalytics(); // sends the first page view itself
      return;
    }
    trackPageView();
  }, [pathname]);

  return null;
};

export default Analytics;
