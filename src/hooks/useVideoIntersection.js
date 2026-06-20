'use client';

import { useEffect, useRef } from 'react';

/**
 * Attach an IntersectionObserver to a video element.
 * - Plays the video when it enters the viewport (≥15% visible).
 * - Pauses it when it leaves.
 * Prevents memory leaks: observer is disconnected on unmount.
 */
export function useVideoIntersection(videoRef) {
    const observerRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        observerRef.current = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    video.play().catch(() => {
                        // Autoplay blocked — ignore silently; it will play on interaction.
                    });
                } else {
                    video.pause();
                }
            },
            { threshold: 0.15 }
        );

        observerRef.current.observe(video);

        return () => {
            observerRef.current?.disconnect();
        };
    }, [videoRef]);
}