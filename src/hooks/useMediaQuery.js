'use client';

import { useEffect, useState } from 'react';

/**
 * Generic matchMedia hook. Returns whether `query` currently matches.
 * SSR-safe and resilient: any failure to construct the query list yields
 * `false` rather than crashing the render tree.
 *
 * @param {string} query - a CSS media query, e.g. '(max-width: 768px)'
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    let mql;
    try {
      mql = window.matchMedia(query);
    } catch {
      return undefined;
    }

    const onChange = () => setMatches(mql.matches);
    onChange();

    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, [query]);

  return matches;
}
