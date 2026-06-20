'use client';

import { useEffect } from 'react';

/**
 * Locks body scroll while `locked` is true and restores it on cleanup.
 * Works alongside Lenis: we stop the Lenis instance if available, then
 * restore it on cleanup. Falls back gracefully when Lenis is absent.
 */
export function useBodyScrollLock(locked) {
    useEffect(() => {
        if (!locked) return;

        // Lenis attaches itself to window.__lenis in the SynKyn setup.
        const lenis = typeof window !== 'undefined' ? window.__lenis : undefined;
        lenis?.stop();

        const scrollY = window.scrollY;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflow = '';
            window.scrollTo(0, scrollY);
            lenis?.start();
        };
    }, [locked]);
}