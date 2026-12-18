import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { colors } from 'theme';

const Bar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 99;
  pointer-events: none;
  background: linear-gradient(90deg, ${colors.primary}, ${colors.primaryTint});
  box-shadow: 0 0 10px ${colors.primary};
  transform: scaleX(0);
  transform-origin: left;
  will-change: transform;
`;

/** A thin line across the top that fills as you read down the page. */
const ScrollProgress = () => {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Capture phase, so page-sized panels that scroll on their own are
    // tracked too. Small scrollers (a message box, a menu list) are ignored.
    const onScroll = (event: Event) => {
      const t = event.target as Element | Document;
      const isPanel =
        t !== document &&
        t instanceof HTMLElement &&
        !/^(TEXTAREA|INPUT|SELECT)$/.test(t.tagName) &&
        t.clientHeight >= window.innerHeight * 0.5;
      if (t !== document && !isPanel) return;
      const el = isPanel
        ? (t as Element)
        : document.scrollingElement || document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const progress = max > 0 ? Math.min(el.scrollTop / max, 1) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    document.addEventListener('scroll', onScroll, {
      capture: true,
      passive: true,
    });
    return () => document.removeEventListener('scroll', onScroll, true);
  }, []);

  return <Bar ref={bar} aria-hidden="true" />;
};

export default ScrollProgress;
