'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const FPS = 24;

function format(totalFrames) {
  const frames = totalFrames % FPS;
  const totalSeconds = Math.floor(totalFrames / FPS);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600) % 24;
  const pad = (n) => String(n).padStart(2, '0');
  return `TC ${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

/**
 * Returns a live 24fps timecode string ("TC HH:MM:SS:FF"). Advances on a
 * wall-clock basis (not raw frame count) so it stays accurate even if the tab
 * throttles rAF. Frozen at frame 0 under reduced-motion.
 */
export function useTimecode() {
  const reduced = useReducedMotion();
  const [tc, setTc] = useState(format(0));
  const startRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return undefined;

    const tick = (now) => {
      if (startRef.current == null) startRef.current = now;
      const elapsed = (now - startRef.current) / 1000;
      setTc(format(Math.floor(elapsed * FPS)));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafRef.current);
  }, [reduced]);

  return tc;
}
