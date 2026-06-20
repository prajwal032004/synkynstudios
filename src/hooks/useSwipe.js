'use client';

import { useRef, useEffect } from 'react';

/**
 * Detect horizontal swipe gestures on a ref'd element.
 * Calls onSwipeLeft / onSwipeRight when the gesture exceeds the threshold.
 * Ignores vertical drags to avoid interfering with scroll.
 */
export function useSwipe(elementRef, { onSwipeLeft, onSwipeRight, threshold = 60 } = {}) {
    const startX = useRef(null);
    const startY = useRef(null);

    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;

        const onTouchStart = (e) => {
            startX.current = e.touches[0].clientX;
            startY.current = e.touches[0].clientY;
        };

        const onTouchEnd = (e) => {
            if (startX.current === null) return;
            const dx = e.changedTouches[0].clientX - startX.current;
            const dy = e.changedTouches[0].clientY - startY.current;

            // Only fire if the gesture is more horizontal than vertical.
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
                if (dx < 0) onSwipeLeft?.();
                else onSwipeRight?.();
            }
            startX.current = null;
            startY.current = null;
        };

        el.addEventListener('touchstart', onTouchStart, { passive: true });
        el.addEventListener('touchend', onTouchEnd, { passive: true });

        return () => {
            el.removeEventListener('touchstart', onTouchStart);
            el.removeEventListener('touchend', onTouchEnd);
        };
    }, [elementRef, onSwipeLeft, onSwipeRight, threshold]);
}