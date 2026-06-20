'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks `prefers-reduced-motion`. SSR-safe (defaults to `false`) and updates
 * live if the user toggles the OS setting. All matchMedia access is guarded so
 * it never throws in non-browser or legacy environments.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    let mql;
    try {
      mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch {
      return undefined;
    }

    const onChange = () => setReduced(mql.matches);
    onChange();

    // Safari < 14 only supports the deprecated addListener signature.
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  return reduced;
}
