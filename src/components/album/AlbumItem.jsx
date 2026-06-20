'use client';

import { useRef, useState, useCallback, memo } from 'react';
import { useVideoIntersection } from '@/hooks/useVideoIntersection';
import styles from './AlbumGrid.module.css';

/* ── Aspect ratios keyed by orientation ─────────────────────────────────── */
const ASPECT_RATIO = {
    landscape: '16 / 10',
    portrait: 'var(--portrait-ratio, auto)',
};

/* ── Icon sub-components ─────────────────────────────────────────────────── */
function SoundOnIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
    );
}

function SoundOffIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
    );
}

/**
 * AlbumItem
 * Renders a single video card in the grid.
 *
 * Props:
 *   item       — album data object (with colSpan added by packer)
 *   isUnmuted  — whether THIS item has audio on
 *   onToggleAudio(id, e) — called when mute button is clicked
 *   onOpen(id) — called when the card is clicked (opens modal)
 */
function AlbumItemBase({ item, isUnmuted, onToggleAudio, onOpen }) {
    const videoRef = useRef(null);
    const [videoReady, setVideoReady] = useState(false);

    // Pause/play based on viewport visibility.
    useVideoIntersection(videoRef);

    // When video has enough data to display a frame, fade in.
    const handleCanPlay = useCallback(() => {
        setVideoReady(true);
    }, []);

    const handleClick = useCallback(() => {
        onOpen(item.id);
    }, [item.id, onOpen]);

    const handleMute = useCallback(
        (e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleAudio(item.id, e);
        },
        [item.id, onToggleAudio]
    );

    return (
        <article
            className={styles.item}
            style={{
                gridColumn: `span ${item.colSpan}`,
                aspectRatio: ASPECT_RATIO[item.orientation] ?? '16 / 9',
            }}
            onClick={handleClick}
            tabIndex={0}
            role="button"
            aria-label={`Open ${item.title}`}
            onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        >
            {/* Gradient thumbnail — visible until video is ready */}
            <span
                className={`${styles.thumbnail} ${videoReady ? styles.hidden : ''}`}
                style={{ background: item.thumbnail }}
                aria-hidden="true"
            />

            {/* The video itself */}
            <video
                ref={videoRef}
                className={`${styles.video} ${videoReady ? styles.ready : ''}`}
                src={item.video}
                autoPlay
                loop
                muted={!isUnmuted}
                playsInline
                preload="metadata"
                onCanPlay={handleCanPlay}
                onContextMenu={(e) => e.preventDefault()}
            />

            {/* Title / category overlay (visible on hover) */}
            <div className={styles.overlay} aria-hidden="true">
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemCategory}>{item.category}</span>
            </div>

            {/* Mute toggle */}
            <button
                className={`${styles.muteBtn} ${isUnmuted ? styles.active : ''}`}
                onClick={handleMute}
                aria-label={isUnmuted ? 'Mute video' : 'Unmute video'}
            >
                {isUnmuted ? <SoundOnIcon /> : <SoundOffIcon />}
            </button>
        </article>
    );
}

// memo: only re-render when the relevant props change
export const AlbumItem = memo(AlbumItemBase, (prev, next) => {
    return (
        prev.item.id === next.item.id &&
        prev.item.colSpan === next.item.colSpan &&
        prev.isUnmuted === next.isUnmuted
    );
});