'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { useReducedMotion } from './useReducedMotion';

/**
 * Mounts Lenis smooth-scroll for the lifetime of the component and drives it
 * from a single rAF loop. Disabled entirely when the user prefers reduced
 * motion (native scroll takes over). Exposes the instance on
 * `window.__lenis` so other engines can subscribe to its `scroll` event
 * instead of attaching their own listeners.
 */
export function useLenis() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return undefined;

    let lenis;
    let rafId;

    try {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false, // let native momentum handle touch — smoother on mobile
        touchMultiplier: 1.5,
      });
    } catch {
      // If Lenis fails to construct, the page still scrolls natively.
      return undefined;
    }

    window.__lenis = lenis;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      try {
        lenis.destroy();
      } catch {
        /* no-op */
      }
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [reduced]);
}
