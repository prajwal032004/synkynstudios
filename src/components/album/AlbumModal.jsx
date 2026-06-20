'use client';

import { useEffect, useRef, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSwipe } from '@/hooks/useSwipe';
import { CustomVideoPlayer } from './CustomVideoPlayer';
import styles from './AlbumGrid.module.css';

/* ── Framer Motion variants ──────────────────────────────────────────────── */
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 28, stiffness: 320, mass: 0.8 },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 16,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
};

/* ── Date formatter ─────────────────────────────────────────────────────── */
function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

/**
 * AlbumModal
 *
 * Props:
 *   isOpen        — boolean
 *   videoId       — id of the currently active item
 *   videos        — full albumData array
 *   onClose()     — close handler
 *   onNavigate('next'|'prev') — navigation handler
 */
function AlbumModalBase({ isOpen, videoId, videos, onClose, onNavigate }) {
  const contentRef = useRef(null);

  const currentIndex = videos.findIndex((v) => v.id === videoId);
  const videoData = currentIndex >= 0 ? videos[currentIndex] : null;
  const hasNext = currentIndex < videos.length - 1;
  const hasPrev = currentIndex > 0;

  // ── Keyboard ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); onNavigate('next'); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); onNavigate('prev'); }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNavigate]);

  // ── Swipe ────────────────────────────────────────────────────────────────
  const handleSwipeLeft = useCallback(() => onNavigate('next'), [onNavigate]);
  const handleSwipeRight = useCallback(() => onNavigate('prev'), [onNavigate]);
  useSwipe(contentRef, { onSwipeLeft: handleSwipeLeft, onSwipeRight: handleSwipeRight });

  // ── Focus trap: focus the content when modal opens ───────────────────────
  useEffect(() => {
    if (isOpen) {
      // Small delay to let Framer Motion finish mounting
      const id = setTimeout(() => contentRef.current?.focus(), 80);
      return () => clearTimeout(id);
    }
  }, [isOpen, videoId]);

  return (
    <AnimatePresence>
      {isOpen && videoData && (
        <motion.div
          className={styles.modalBackdrop}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.22, ease: 'easeOut' }}
          onClick={onClose}
          aria-modal="true"
          role="dialog"
          aria-label={`Video: ${videoData.title}`}
        >
          <motion.div
            ref={contentRef}
            className={styles.modalContent}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
            style={{ outline: 'none' }}
          >
            {/* Close button */}
            <button
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Video pane */}
            <div className={styles.modalVideoWrap}>
              {/*
                Key prop on video forces React to unmount/remount it when
                videoData.id changes — otherwise the video element reuses its
                src and the previous clip keeps playing.
              */}
              <CustomVideoPlayer key={videoData.id} src={videoData.video} />
            </div>

            {/* Info pane */}
            <div className={styles.modalInfo}>
              <span className={styles.modalCounter} aria-live="polite">
                {currentIndex + 1} / {videos.length}
              </span>

              <span className={styles.modalCategory}>{videoData.category}</span>

              <h2 className={styles.modalTitle}>{videoData.title}</h2>

              <p className={styles.modalDesc}>{videoData.description}</p>

              <div className={styles.modalControls}>
                <button
                  className={styles.navBtn}
                  onClick={() => onNavigate('prev')}
                  disabled={!hasPrev}
                  aria-label="Previous video"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  Prev
                </button>

                <button
                  className={styles.navBtn}
                  onClick={() => onNavigate('next')}
                  disabled={!hasNext}
                  aria-label="Next video"
                >
                  Next
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              <div className={styles.modalDate}>
                {formatDate(videoData.date)}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const AlbumModal = memo(AlbumModalBase);