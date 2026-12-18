import { useEffect } from 'react';

/**
 * Elements that fade up as they scroll into view, on every page. Anything
 * with `data-sr` is also picked up, so one-off elements (like the Freebies
 * cards) can opt in.
 */
const TARGETS = [
  'main a[href^="/work/"]',
  'main a[href^="/blog/"]',
  'main section',
  'main dl > div',
  'main ol > li',
  'main h2',
  'main h3',
  'main figure',
  'main blockquote',
  '[data-sr]',
].join(',');

// Anything with its own entrance (.animated slideIn..., the Menu panels and
// the About columns) keeps it; reveal would replace that animation.
const SKIP = '[data-sr-done],.animated';

const reducedMotion = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Mount once. Watches the DOM, because pages are loaded on demand and some
 * (like the blog) fill in after a fetch. It sets up once for the life of the
 * app and does not restart on navigation: a restart could tear the observer
 * down just after tagging the new page's elements, leaving them hidden for
 * good (they are hidden by CSS until this adds `is-visible`).
 */
const ScrollReveal = (): null => {
  useEffect(() => {
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observed = new Set<HTMLElement>();

    // threshold 0: reveal as soon as any part is on screen, so a block taller
    // than the window can never get stuck hidden.
    const observer = new IntersectionObserver(
      entries => {
        // Stagger only the items that appear together in this batch, so a
        // lone heading far down the page doesn't wait for its siblings.
        entries
          .filter(entry => entry.isIntersecting)
          .forEach((entry, index) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty('--delay', `${Math.min(index, 5) * 90}ms`);
            el.classList.add('is-visible');
            observer.unobserve(el);
            observed.delete(el);
          });
      },
      { threshold: 0, rootMargin: '0px 0px -5% 0px' },
    );

    const tag = () => {
      // Forget elements of pages that have gone, so the set never grows.
      observed.forEach(el => {
        if (!el.isConnected) {
          observer.unobserve(el);
          observed.delete(el);
        }
      });
      document.querySelectorAll<HTMLElement>(TARGETS).forEach(el => {
        if (el.hasAttribute('data-sr-done')) return;
        // Skip anything with its own entrance, or inside another revealed
        // block (the parent animates the lot).
        if (el.closest('.animated')) return;
        if (el.parentElement?.closest(SKIP)) return;
        // A link inside a sentence or list is part of that text, not a card.
        if (el.tagName === 'A' && el.closest('p, li')) return;
        // Only now is it hidden (see animations.css), so with no JS or
        // no IntersectionObserver the content simply stays visible.
        el.setAttribute('data-sr-done', '');
        observed.add(el);
        observer.observe(el);
      });
    };

    // Many DOM changes can land in one frame (forms, blog posts loading), so
    // search the page once per frame instead of once per change.
    let frame = 0;
    const tagSoon = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        tag();
      });
    };

    tag();
    const mutations = new MutationObserver(tagSoon);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
};

export default ScrollReveal;
