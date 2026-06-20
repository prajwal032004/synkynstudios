'use client';

import { useEffect, useRef } from 'react';
import { clamp, smoothstep } from '@/lib/math';
import { useReducedMotion } from './useReducedMotion';

/**
 * Desktop hero engine — a single rAF loop that:
 *   1. ZOOMS the framed player on scroll until its sides meet the viewport
 *      edges (width-fill), then HOLDS. Never full-covers.
 *   2. TILTS the frame in 3D toward the cursor; the tilt flattens to zero as
 *      the frame fills the screen so the final state reads clean.
 *   3. PARALLAXES inner layers (video, glare, overlay content, prompt text,
 *      scroll cue) off the cursor for depth.
 *
 * Pure transform + opacity writes; the only per-frame layout read is the
 * hero's bounding rect for scroll progress. Returns a ref bag to spread onto
 * the markup. Disabled under reduced motion (engine never starts).
 *
 * @returns {object} refs to attach: hero, sticky, frame, video, glare,
 *   overlay, overlayInner, promptInner, cue
 */
export function useHeroZoom() {
  const reduced = useReducedMotion();

  const heroRef = useRef(null);
  const stickyRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const glareRef = useRef(null);
  const overlayRef = useRef(null);
  const overlayInnerRef = useRef(null);
  const promptInnerRef = useRef(null);
  const cueRef = useRef(null);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return undefined;

    const hero = heroRef.current;
    const frame = frameRef.current;
    const sticky = stickyRef.current;
    if (!hero || !frame) return undefined;

    const video = videoRef.current;
    const glare = glareRef.current;
    const overlay = overlayRef.current;
    const overlayInner = overlayInnerRef.current;
    const promptInner = promptInnerRef.current;
    const cue = cueRef.current;

    // ---- state ----
    let coverScale = 1;
    let curScale = 1;
    let running = false;
    let rafId = 0;
    let resizeTimer = 0;
    // tilt + parallax targets/current
    let tRX = 0;
    let tRY = 0;
    let cRX = 0;
    let cRY = 0;
    let pxN = 0;
    let pyN = 0;

    // Bring the frame's sides flush to the viewport edges without letting it
    // overflow viewport height. Clamp ≥ 1 so it never shrinks.
    const measure = () => {
      const fw = frame.offsetWidth;
      const fh = frame.offsetHeight;
      if (!fw || !fh) {
        coverScale = 1;
        return;
      }
      coverScale = Math.min(window.innerWidth / fw, window.innerHeight / fh);
      if (coverScale < 1) coverScale = 1;
    };

    const targetProgress = () => {
      let r;
      try {
        r = hero.getBoundingClientRect();
      } catch {
        return 0;
      }
      const range = r.height - window.innerHeight;
      if (range <= 0) return 0;
      return clamp(-r.top / range, 0, 1);
    };

    const loop = () => {
      if (!running) return;
      const p = targetProgress();

      // ---- ZOOM: completes by ~62% of the runway, then holds at edges ----
      const zoomP = clamp(p / 0.62, 0, 1);
      const eased = smoothstep(zoomP);
      const targetScale = 1 + (coverScale - 1) * eased;
      curScale += (targetScale - curScale) * 0.14; // damped follow
      if (Math.abs(targetScale - curScale) < 0.0004) curScale = targetScale;

      // tilt fades to zero as the frame flattens against the screen
      const flat = 1 - eased;
      cRX += (tRX * flat - cRX) * 0.09;
      cRY += (tRY * flat - cRY) * 0.09;
      frame.style.transform =
        'scale(' +
        curScale.toFixed(4) +
        ') rotateX(' +
        cRX.toFixed(3) +
        'deg) rotateY(' +
        cRY.toFixed(3) +
        'deg)';

      // ---- DEPTH: parallax inner layers off the cursor ----
      const d = flat;
      if (video) {
        video.style.transform =
          'scale(1.05) translate(' +
          (pxN * 5 * d).toFixed(2) +
          'px,' +
          (pyN * 5 * d).toFixed(2) +
          'px)';
      }
      if (glare) {
        glare.style.opacity = (0.16 * flat).toFixed(3);
        glare.style.background =
          'radial-gradient(closest-side, rgba(255,255,255,.45), rgba(242,213,0,.06) 45%, transparent 72%)';
        glare.style.transform =
          'translate(' +
          (pxN * 55).toFixed(1) +
          '%,' +
          (pyN * 55).toFixed(1) +
          '%)';
      }
      if (promptInner) {
        promptInner.style.transform =
          'translate(' +
          (pxN * -10 * d).toFixed(2) +
          'px,' +
          (pyN * -6 * d).toFixed(2) +
          'px)';
      }
      if (overlay) {
        const ov = 1 - clamp(zoomP / 0.45, 0, 1);
        overlay.style.opacity = ov.toFixed(3);
        overlay.style.pointerEvents = ov < 0.05 ? 'none' : '';
      }
      if (overlayInner) {
        overlayInner.style.transform =
          'translate(' +
          (pxN * -16 * d).toFixed(2) +
          'px,' +
          (pyN * -12 * d).toFixed(2) +
          'px)';
      }
      if (cue) {
        cue.style.opacity = (1 - clamp(zoomP / 0.18, 0, 1)).toFixed(3);
      }

      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
    };

    // cursor → tilt + parallax targets
    const onMove = (e) => {
      let r;
      try {
        r = sticky.getBoundingClientRect();
      } catch {
        return;
      }
      pxN = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * 2; // -1..1
      pyN = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * 2; // -1..1
      tRY = pxN * 5.5;
      tRX = -pyN * 4.5;
    };
    const onLeave = () => {
      pxN = 0;
      pyN = 0;
      tRX = 0;
      tRY = 0;
    };

    if (sticky) {
      sticky.addEventListener('mousemove', onMove, { passive: true });
      sticky.addEventListener('mouseleave', onLeave);
    }

    measure();

    // Run the engine only while the hero is on screen.
    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) start();
          else stop();
        },
        { threshold: 0 }
      );
      io.observe(hero);
    } else {
      start();
    }

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // One more measure+start after layout settles (fonts, video metadata).
    requestAnimationFrame(() => {
      measure();
      start();
    });

    return () => {
      stop();
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      if (io) io.disconnect();
      if (sticky) {
        sticky.removeEventListener('mousemove', onMove);
        sticky.removeEventListener('mouseleave', onLeave);
      }
    };
  }, [reduced]);

  return {
    heroRef,
    stickyRef,
    frameRef,
    videoRef,
    glareRef,
    overlayRef,
    overlayInnerRef,
    promptInnerRef,
    cueRef,
  };
}
