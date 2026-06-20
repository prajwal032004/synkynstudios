'use client';

import { useEffect, useRef } from 'react';
import { clamp } from '@/lib/math';
import { ROADMAP_PATH, BREAKPOINT } from '@/lib/constants';

/**
 * Drives the capabilities roadmap: a lit SVG path that draws in proportion to
 * scroll, a glowing dot that rides along it (getPointAtLength), and `.active`
 * toggling on each cap-node as the dot passes its midpoint. The path geometry
 * swaps between desktop (S-curve) and mobile (straight line) on resize.
 *
 * Returns refs to attach to the container, both path elements, and the dot.
 * Everything is guarded so missing geometry or detached nodes never throw.
 */
export function useRoadmap() {
  const containerRef = useRef(null);
  const pathBgRef = useRef(null);
  const pathFillRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const container = containerRef.current;
    const pathBg = pathBgRef.current;
    const pathFill = pathFillRef.current;
    const dot = dotRef.current;
    if (!container || !pathFill) return undefined;

    let pathLength = 0;

    const setPath = () => {
      const d =
        window.innerWidth <= BREAKPOINT.mobile
          ? ROADMAP_PATH.mobile
          : ROADMAP_PATH.desktop;
      pathFill.setAttribute('d', d);
      if (pathBg) pathBg.setAttribute('d', d);
      try {
        pathLength = pathFill.getTotalLength();
      } catch {
        pathLength = 0;
        return;
      }
      pathFill.style.strokeDasharray = String(pathLength);
      pathFill.style.strokeDashoffset = String(pathLength);
    };
    setPath();

    const getNodes = () =>
      Array.from(container.querySelectorAll('.cap-node'));

    let ticking = false;
    const update = () => {
      ticking = false;
      if (!pathLength) return;
      const vh = window.innerHeight;
      let rr;
      try {
        rr = container.getBoundingClientRect();
      } catch {
        return;
      }
      const p = clamp((vh * 0.7 - rr.top) / rr.height, 0, 1);
      const draw = pathLength * p;
      pathFill.style.strokeDashoffset = String(pathLength - draw);

      if (dot) {
        try {
          const pt = pathFill.getPointAtLength(draw);
          dot.style.left = pt.x + '%';
          dot.style.top = pt.y + '%';
          const dotY = rr.top + (pt.y / 100) * rr.height;
          getNodes().forEach((node) => {
            const nr = node.getBoundingClientRect();
            if (dotY > nr.top + nr.height / 2 - 50) node.classList.add('active');
            else node.classList.remove('active');
          });
        } catch {
          /* ignore transient geometry errors */
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setPath();
        update();
      }, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (window.__lenis?.on) window.__lenis.on('scroll', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
      if (window.__lenis?.off) window.__lenis.off('scroll', onScroll);
    };
  }, []);

  return { containerRef, pathBgRef, pathFillRef, dotRef };
}
