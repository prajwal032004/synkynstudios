'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Cursor-driven 3D tilt for a single team card. Attach `cardRef` to the card,
 * `glareRef` to its glare layer, and `slateRef` to its caption slate. The card
 * lifts and rotates toward the pointer with a damped follow, the glare tracks
 * the cursor, and the slate counter-parallaxes slightly. A self-terminating rAF
 * keeps it cheap: the loop stops once the card settles back to rest.
 *
 * No-op under reduced motion.
 */
export function useTeamTilt() {
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const slateRef = useRef(null);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return undefined;
    const card = cardRef.current;
    if (!card) return undefined;

    const glare = glareRef.current;
    const slate = slateRef.current;

    let tRX = 0;
    let tRY = 0;
    let cRX = 0;
    let cRY = 0;
    let lift = 0;
    let tLift = 0;
    let raf = null;
    let alive = false;

    const apply = () => {
      cRX += (tRX - cRX) * 0.16;
      cRY += (tRY - cRY) * 0.16;
      lift += (tLift - lift) * 0.16;
      card.style.transform =
        'perspective(1000px) rotateX(' +
        cRX.toFixed(2) +
        'deg) rotateY(' +
        cRY.toFixed(2) +
        'deg) translateY(' +
        lift.toFixed(2) +
        'px)';
      const settled =
        Math.abs(tRX - cRX) < 0.02 &&
        Math.abs(tRY - cRY) < 0.02 &&
        Math.abs(tLift - lift) < 0.05;
      if (alive || !settled) raf = requestAnimationFrame(apply);
      else raf = null;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onEnter = () => {
      alive = true;
      tLift = -6;
      kick();
    };
    const onMove = (e) => {
      let r;
      try {
        r = card.getBoundingClientRect();
      } catch {
        return;
      }
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tRY = nx * 11;
      tRX = -ny * 11;
      if (glare) {
        glare.style.opacity = '0.5';
        glare.style.transform =
          'translate(' + (nx * 60).toFixed(1) + '%,' + (ny * 60).toFixed(1) + '%)';
      }
      if (slate) {
        slate.style.transform =
          'translate(' + (nx * -10).toFixed(1) + 'px,' + (ny * -8).toFixed(1) + 'px)';
      }
      kick();
    };
    const onLeave = () => {
      alive = false;
      tRX = 0;
      tRY = 0;
      tLift = 0;
      if (glare) glare.style.opacity = '0';
      if (slate) slate.style.transform = '';
      kick();
    };

    card.addEventListener('mouseenter', onEnter);
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      card.removeEventListener('mouseenter', onEnter);
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced]);

  return { cardRef, glareRef, slateRef };
}
