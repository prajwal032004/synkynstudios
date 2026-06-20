'use client';

import { useEffect } from 'react';

/**
 * Battery/perf guard for hero footage: pauses a <video> when it scrolls out of
 * view and resumes when it returns. Every play() is awaited and its promise
 * rejection swallowed (autoplay can be blocked or interrupted — that must never
 * surface as an unhandled rejection).
 *
 * @param {React.RefObject<HTMLVideoElement>} ref
 */
export function useVideoAutoplay(ref) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;

    const safePlay = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };

    // Kick off an initial play attempt (covers browsers that don't honour the
    // autoplay attribute until the element is interactable).
    safePlay();

    if (typeof IntersectionObserver === 'undefined') return undefined;

    let observer;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              safePlay();
            } else {
              try {
                video.pause();
              } catch {
                /* no-op */
              }
            }
          });
        },
        { threshold: 0.05 }
      );
    } catch {
      return undefined;
    }

    observer.observe(video);
    return () => observer.disconnect();
  }, [ref]);
}
