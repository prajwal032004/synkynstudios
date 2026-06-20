'use client';

import { useEffect } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Smooth in-page anchor scrolling. Intercepts clicks on any `<a href="#...">`
 * and animates from the current position to the target, instead of the browser
 * jumping instantly. Routes through Lenis when it's active (window.__lenis) and
 * falls back to native smooth scroll otherwise. A dynamic offset keeps the
 * target clear of the fixed navbar, and `#top` always returns to the very top.
 *
 * Honours reduced motion (instant jump). Modifier-clicks, external links, and
 * mailto/tel are left untouched.
 */
export function useAnchorScroll() {
    const reduced = useReducedMotion();

    useEffect(() => {
        if (typeof document === 'undefined') return undefined;

        const onClick = (e) => {
            // Ignore modified clicks / non-left buttons so "open in new tab" still works.
            if (
                e.defaultPrevented ||
                e.button !== 0 ||
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                e.altKey
            ) {
                return;
            }

            const anchor = e.target.closest?.('a[href]');
            if (!anchor) return;

            const href = anchor.getAttribute('href');
            // Only handle pure in-page hashes ("#about"), not "#" or "/path#x".
            if (!href || href === '#' || href.charAt(0) !== '#') return;

            const id = href.slice(1);

            // Height of the fixed navbar (+ a little breathing room), read live so it
            // works whether the bar is in its full or shrunk state.
            const nav = document.querySelector('nav');
            const navOffset = (nav?.offsetHeight || 64) + 14;

            const lenis = typeof window !== 'undefined' ? window.__lenis : null;
            const useLenis = lenis && !reduced;

            // "#top" → go to the very top, no offset.
            if (id === 'top') {
                e.preventDefault();
                if (useLenis) lenis.scrollTo(0);
                else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
                history.replaceState(null, '', href);
                return;
            }

            const target = document.getElementById(id);
            if (!target) return; // unknown anchor — let the browser handle it

            e.preventDefault();
            if (useLenis) {
                lenis.scrollTo(target, { offset: -navOffset });
            } else {
                const y =
                    target.getBoundingClientRect().top + window.scrollY - navOffset;
                window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
            }
            history.replaceState(null, '', href);
        };

        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [reduced]);
}