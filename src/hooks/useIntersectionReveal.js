'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Reveal-on-scroll. Observes every element matching `selector` inside the
 * document and adds `.in` once it crosses the threshold. Falls back to
 * revealing everything immediately if IntersectionObserver is unavailable.
 *
 * Designed to run once on mount; pass a `deps` array if the observed set can
 * change (e.g. data loaded async).
 *
 * @param {string} selector  CSS selector for reveal targets
 * @param {object} [options] IntersectionObserver options
 */
export function useIntersectionReveal(
  selector = '.reveal',
  { threshold = 0.14, rootMargin = '0px 0px -8% 0px', once = true } = {}
) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length) return undefined;

    // Graceful degradation: no IO → just show everything.
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('in'));
      return undefined;
    }

    let observer;
    try {
      observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              if (once) obs.unobserve(entry.target);
            } else if (!once) {
              entry.target.classList.remove('in');
            }
          });
        },
        { threshold, rootMargin }
      );
    } catch {
      nodes.forEach((n) => n.classList.add('in'));
      return undefined;
    }

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [selector, threshold, rootMargin, once, pathname]);
}
