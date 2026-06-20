'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const DURATION = 2200; // ms of simulated load progress

/**
 * Drives the intro loader: a rAF-based progress counter (0→100), then a FLIP
 * hand-off where the loader logo flies to the navbar logo's position before the
 * panels split open. Exposes progress + phase flags and a `done` boolean the
 * app can use to gate scroll-locked behaviour.
 *
 * Refs for the two logo nodes are returned so the Loader/Navbar can attach them.
 * Under reduced motion the whole sequence is skipped (instant `done`).
 */
export function useLoader(enabled = true) {
  const reduced = useReducedMotion();

  const [progress, setProgress] = useState(enabled ? 0 : 100);
  const [phase, setPhase] = useState(enabled ? 'loading' : 'done'); // loading → animating → open → done
  const loaderLogoRef = useRef(null);
  const navLogoRef = useRef(null);
  const rafRef = useRef(0);
  const startRef = useRef(null);

  // FLIP the loader logo onto the nav logo, then open the panels.
  const runHandoff = useCallback(() => {
    const loaderLogo = loaderLogoRef.current;
    const navLogo = navLogoRef.current;

    // If either node is missing or measurement fails, just open immediately.
    const finishOpen = () => {
      setPhase('open');
      window.setTimeout(() => setPhase('done'), 1050);
    };

    if (!loaderLogo || !navLogo) {
      setPhase('animating');
      finishOpen();
      return;
    }

    let from;
    let to;
    try {
      from = loaderLogo.getBoundingClientRect();
      to = navLogo.getBoundingClientRect();
    } catch {
      setPhase('animating');
      finishOpen();
      return;
    }

    if (!from.width || !to.width) {
      setPhase('animating');
      finishOpen();
      return;
    }

    const scale = to.width / from.width;
    const tx = to.left + to.width / 2 - (from.left + from.width / 2);
    const ty = to.top + to.height / 2 - (from.top + from.height / 2);

    setPhase('animating');

    // Apply the FLIP transform on the next frame so the class/phase change has
    // committed first.
    requestAnimationFrame(() => {
      loaderLogo.style.transition = 'transform 1s var(--ease-film)';
      loaderLogo.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    });

    window.setTimeout(finishOpen, 1000);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if (reduced || !enabled) {
      setProgress(100);
      setPhase('done');
      return undefined;
    }

    const tick = (now) => {
      if (startRef.current == null) startRef.current = now;
      const elapsed = now - startRef.current;
      const pct = Math.min(100, Math.round((elapsed / DURATION) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        runHandoff();
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafRef.current);
  }, [reduced, runHandoff, enabled]);

  return { progress, phase, loaderLogoRef, navLogoRef, done: phase === 'done' };
}