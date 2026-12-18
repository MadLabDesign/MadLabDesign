import React, { useLayoutEffect, useRef, useState } from 'react';

const srOnly: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
};

const PARTS = /^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/;

/**
 * Counts a number up when it scrolls into view ("13%" runs 0 to 13).
 * Values with no number, or a range like "4s → 1.5s", show as written.
 */
const CountUp = ({ value, ms = 1200 }: { value: string; ms?: number }) => {
  const match = value.includes('→') ? null : PARTS.exec(value);
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<string>(value);

  // Layout effect: reset to 0 before the first paint, so the final number
  // never flashes on screen first.
  useLayoutEffect(() => {
    if (!match || !ref.current) return undefined;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined')
      return undefined;

    const [, prefix, num, suffix] = match;
    const target = parseFloat(num);
    const decimals = (num.split('.')[1] || '').length;
    let frame = 0;
    setShown(`${prefix}${(0).toFixed(decimals)}${suffix}`);

    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / ms, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Screen readers get the final value at once; the counting text is hidden
  // from them so they never read a half-counted number.
  return (
    <>
      <strong ref={ref} aria-hidden="true">
        {shown}
      </strong>
      <span style={srOnly}>{value}</span>
    </>
  );
};

export default CountUp;
