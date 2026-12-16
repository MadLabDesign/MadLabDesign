import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import {
  getConsent,
  loadAnalytics,
  setConsent,
  trackPageView,
} from 'lib/analytics';

const Bar = styled.div`
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 1000;
  max-width: 460px;
  padding: 16px 18px;
  border: 1px solid var(--c-border);
  border-radius: 8px;
  background: var(--c-code-bg);
  color: var(--c-white-body);
  font-size: 14px;
  line-height: 1.5;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);

  p {
    margin: 0 0 12px;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

const Btn = styled.button<{ primary?: boolean }>`
  cursor: pointer;
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid var(--c-border);
  font: inherit;
  background: ${p => (p.primary ? 'var(--c-white)' : 'transparent')};
  color: ${p => (p.primary ? 'var(--c-black)' : 'var(--c-white)')};
`;

/** Cookie notice + page-view tracking. Must sit inside <Router>. */
const Consent = () => {
  const [choice, setChoice] = useState(getConsent);
  const { pathname } = useLocation();

  useEffect(() => {
    if (choice === 'granted') loadAnalytics();
  }, [choice]);

  // Skip the first run: loadAnalytics already sends the first page view.
  const [first, setFirst] = useState(true);
  useEffect(() => {
    if (first) return setFirst(false);
    if (choice === 'granted') trackPageView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (choice) return null;

  const decide = (c: 'granted' | 'denied') => {
    setConsent(c);
    setChoice(c);
  };

  return (
    <Bar role="dialog" aria-label="Analytics consent">
      <p>
        I use Google Analytics to see which pages get read. It only runs if you
        say yes, and I don&apos;t collect your name or contact details.{' '}
        <Link to="/privacy">Privacy policy</Link>.
      </p>
      <Actions>
        <Btn primary onClick={() => decide('granted')}>
          Accept
        </Btn>
        <Btn onClick={() => decide('denied')}>Decline</Btn>
      </Actions>
    </Bar>
  );
};

export default Consent;
