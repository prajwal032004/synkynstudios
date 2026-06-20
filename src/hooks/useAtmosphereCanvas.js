'use client';

import { useEffect } from 'react';
import { BREAKPOINT } from '@/lib/constants';
import { useReducedMotion } from './useReducedMotion';

/**
 * Ambient particle field rendered onto two canvases (the fixed fx layer and the
 * loader's own canvas) plus a cursor-emitted spark trail (fx layer only).
 * Triangular "flakes" drift upward with a sine wobble; moving the cursor spawns
 * sparks (distance-gated), clicking bursts a handful, and a few burn hot.
 *
 * Honours reduced motion (never starts), pauses on tab-hide, and guards every
 * canvas/context acquisition so a missing 2D context can't crash the app.
 *
 * @param {React.RefObject<HTMLCanvasElement>} fxRef     persistent background
 * @param {React.RefObject<HTMLCanvasElement>} loaderRef loader overlay (optional)
 */
export function useAtmosphereCanvas(fxRef, loaderRef) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return undefined;

    const canvas = fxRef?.current ?? null;
    const canvasL = loaderRef?.current ?? null;
    if (!canvas && !canvasL) return undefined;

    let ctx = null;
    let ctxL = null;
    try {
      ctx = canvas ? canvas.getContext('2d') : null;
      ctxL = canvasL ? canvasL.getContext('2d') : null;
    } catch {
      return undefined;
    }
    if (!ctx && !ctxL) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const COUNT = window.innerWidth < BREAKPOINT.mobile ? 18 : 44;
    const SPARK_MAX = 120;

    let W = 0;
    let H = 0;
    let flakes = [];
    let sparks = [];
    let running = true;
    let rafId = 0;
    let lastEmitX = 0;
    let lastEmitY = 0;
    let resizeTimer = 0;

    const sizeCanvas = (c) => {
      if (!c) return;
      c.width = W;
      c.height = H;
      c.style.width = window.innerWidth + 'px';
      c.style.height = window.innerHeight + 'px';
    };
    const resize = () => {
      W = window.innerWidth * dpr;
      H = window.innerHeight * dpr;
      sizeCanvas(canvas);
      sizeCanvas(canvasL);
    };

    const make = () => {
      flakes = [];
      for (let i = 0; i < COUNT; i += 1) {
        flakes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          s: (Math.random() * 3 + 1.5) * dpr,
          vx: (Math.random() * 1.2 + 0.4) * dpr,
          vy: (-Math.random() * 0.9 - 0.3) * dpr,
          a: Math.random() * 0.32 + 0.08,
          rot: Math.random() * Math.PI * 2,
          vr: Math.random() * 0.04 - 0.02,
          w: Math.random() * Math.PI * 2,
          vw: Math.random() * 0.04 + 0.01,
        });
      }
    };

    const spawnSpark = (x, y, burst) => {
      for (let i = 0; i < burst; i += 1) {
        if (sparks.length >= SPARK_MAX) sparks.shift();
        const ang = Math.random() * Math.PI * 2;
        const spd = (Math.random() * 1.1 + 0.2) * dpr;
        sparks.push({
          x: x + (Math.random() - 0.5) * 14 * dpr,
          y: y + (Math.random() - 0.5) * 14 * dpr,
          s: (Math.random() * 2.6 + 1.2) * dpr,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.35 * dpr,
          a: Math.random() * 0.45 + 0.35,
          life: 1,
          decay: Math.random() * 0.012 + 0.008,
          rot: Math.random() * Math.PI * 2,
          vr: Math.random() * 0.12 - 0.06,
          hot: Math.random() < 0.35,
        });
      }
    };

    const tri = (c, x, y, s, rot, alpha, color) => {
      if (!c) return;
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.globalAlpha = alpha;
      c.fillStyle = color || '#F2D500';
      c.beginPath();
      c.moveTo(0, -s);
      c.lineTo(s, s);
      c.lineTo(-s, s);
      c.closePath();
      c.fill();
      c.restore();
    };

    const loop = () => {
      if (!running) return;
      if (ctx) ctx.clearRect(0, 0, W, H);
      if (ctxL) ctxL.clearRect(0, 0, W, H);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.w += f.vw;
        f.x += f.vx;
        f.y += f.vy + Math.sin(f.w) * 0.4 * dpr;
        f.rot += f.vr;
        if (f.x > W + 10) f.x = -10;
        if (f.y < -10) f.y = H + 10;
        tri(ctx, f.x, f.y, f.s, f.rot, f.a, '#F2D500');
        tri(ctxL, f.x, f.y, f.s, f.rot, f.a, '#F2D500');
      }

      if (ctx && sparks.length) {
        for (let j = sparks.length - 1; j >= 0; j -= 1) {
          const sp = sparks[j];
          sp.vy += 0.012 * dpr;
          sp.vx *= 0.985;
          sp.vy *= 0.985;
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.rot += sp.vr;
          sp.life -= sp.decay;
          if (sp.life <= 0) {
            sparks.splice(j, 1);
            continue;
          }
          tri(
            ctx,
            sp.x,
            sp.y,
            sp.s * (0.4 + sp.life * 0.6),
            sp.rot,
            sp.a * sp.life,
            sp.hot ? '#FFEA3D' : '#F2D500'
          );
        }
      }
      rafId = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const mx = e.clientX * dpr;
      const my = e.clientY * dpr;
      const dx = mx - lastEmitX;
      const dy = my - lastEmitY;
      if (dx * dx + dy * dy > 10 * dpr * (10 * dpr)) {
        spawnSpark(mx, my, 2);
        lastEmitX = mx;
        lastEmitY = my;
      }
    };
    const onDown = (e) => spawnSpark(e.clientX * dpr, e.clientY * dpr, 10);
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        make();
      }, 200);
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running) rafId = requestAnimationFrame(loop);
    };

    resize();
    make();
    loop();

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [fxRef, loaderRef, reduced]);
}
