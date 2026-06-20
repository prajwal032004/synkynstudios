'use client';

import { useRef } from 'react';
import { Loader } from './Loader';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Atmosphere } from '@/components/atmosphere/Atmosphere';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { useLoader } from '@/hooks/useLoader';
import { useLenis } from '@/hooks/useLenis';
import { useAnchorScroll } from '@/hooks/useAnchorScroll';
import { useAtmosphereCanvas } from '@/hooks/useAtmosphereCanvas';
import { useIntersectionReveal } from '@/hooks/useIntersectionReveal';
import { usePathname } from 'next/navigation';

/**
 * Top-level client island. Owns every cross-cutting interactive concern so the
 * page itself (and its sections) can stay as light as possible:
 *   - the intro loader + its FLIP logo hand-off to the navbar,
 *   - the ambient particle canvas (shared between fx layer and loader),
 *   - Lenis smooth scroll,
 *   - the global scroll-reveal observer.
 *
 * Each decorative subsystem is wrapped in an ErrorBoundary so a cosmetic
 * failure can never blank the page — the server-rendered content inside
 * `children` is never at risk.
 */
export function Shell({ children }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { progress, phase, loaderLogoRef, navLogoRef, done } = useLoader(isHome);

  const fxCanvasRef = useRef(null);
  const loaderCanvasRef = useRef(null);

  // Smooth scroll + reveal run for the page's lifetime.
  useLenis();
  useAnchorScroll();
  useIntersectionReveal('.reveal');

  // One particle engine paints both the persistent fx layer and the loader.
  useAtmosphereCanvas(fxCanvasRef, loaderCanvasRef);

  return (
    <>
      <ErrorBoundary>
        <Atmosphere fxRef={fxCanvasRef} />
      </ErrorBoundary>

      <ErrorBoundary>
        <Loader
          progress={progress}
          phase={phase}
          logoRef={loaderLogoRef}
          canvasRef={loaderCanvasRef}
        />
      </ErrorBoundary>

      <Navbar navLogoRef={navLogoRef} loaderDone={done} />

      <main>{children}</main>

      <Footer />
    </>
  );
}
