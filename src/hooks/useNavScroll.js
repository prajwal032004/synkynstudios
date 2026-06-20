'use client';

import { useEffect, useRef } from 'react';

/**
 * Navbar scroll behaviour, isolated to the nav element:
 *   - Past 60px and scrolling DOWN → hide (translateY off-screen).
 *   - Scrolling UP → show; past 40px → shrink (denser padding, darker bg).
 *   - While the intro loader is still running, never hide — the FLIP logo
 *     hand-off needs the bar to stay put.
 *
 * Throttled to one update per frame and wired to both the native scroll event
 * and Lenis's scroll event so it works with or without smooth scroll.
 *
 * @param {React.RefObject<HTMLElement>} navRef
 * @param {boolean} loaderDone
 */
export function useNavScroll(navRef, loaderDone) {
  const doneRef = useRef(loaderDone);
  doneRef.current = loaderDone;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const nav = navRef.current;
    if (!nav) return undefined;

    let ticking = false;
    let lastY = window.scrollY || window.pageYOffset;

    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset;
      const initialLoad = !doneRef.current;

      if (y > lastY && y > 60 && !initialLoad) {
        nav.classList.add('hidden-on-scroll');
        nav.classList.remove('shrink');
      } else {
        nav.classList.remove('hidden-on-scroll');
        if (y > 40) nav.classList.add('shrink');
        else nav.classList.remove('shrink');
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.__lenis?.on) window.__lenis.on('scroll', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (window.__lenis?.off) window.__lenis.off('scroll', onScroll);
    };
  }, [navRef]);
}
