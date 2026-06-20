'use client';

import { useState, useCallback } from 'react';
import { albumData } from '@/data/album';
import { AlbumGrid } from './AlbumGrid.jsx';
import { AlbumModal } from './AlbumModal';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import styles from './AlbumGrid.module.css';

/**
 * AlbumView
 * ─────────────────────────────────────────────────────────────────────────────
 * Top-level client island for the Album page.
 * Owns two pieces of state:
 *   – activeAudioId  : which grid item (if any) has audio on
 *   – modalVideoId   : which item is open in the modal (null → closed)
 *
 * Everything else is delegated to AlbumGrid / AlbumModal / hooks.
 * Shell handles Navbar, Footer, Atmosphere, Lenis — nothing duplicated here.
 */
export function AlbumView({ limit, hideHeader }) {
  const [activeAudioId, setActiveAudioId] = useState(null);
  const [modalVideoId, setModalVideoId] = useState(null);

  const displayData = limit ? albumData.slice(0, limit) : albumData;

  // Lock body scroll (+ pause Lenis) while modal is open.
  useBodyScrollLock(!!modalVideoId);

  /* ── Audio toggle — only one video unmuted at a time ───────────────────── */
  const handleToggleAudio = useCallback((id, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setActiveAudioId((prev) => (prev === id ? null : id));
  }, []);

  /* ── Modal open / close ──────────────────────────────────────────────────── */
  const handleOpenModal = useCallback((id) => {
    setModalVideoId(id);
    // Mute all grid videos when modal opens — the modal video has controls.
    setActiveAudioId(null);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalVideoId(null);
  }, []);

  /* ── Modal navigation ────────────────────────────────────────────────────── */
  const handleNavigate = useCallback(
    (direction) => {
      const currentIndex = displayData.findIndex((v) => v.id === modalVideoId);
      if (direction === 'next' && currentIndex < displayData.length - 1) {
        setModalVideoId(displayData[currentIndex + 1].id);
      } else if (direction === 'prev' && currentIndex > 0) {
        setModalVideoId(displayData[currentIndex - 1].id);
      }
    },
    [modalVideoId, displayData]
  );

  return (
    <div className={hideHeader ? '' : styles.albumWrap}>
      {/* Section header */}
      {!hideHeader && (
        <header className={styles.head}>
          <h1 className={styles.h1}>Reels Album.</h1>
          <p className={styles.lede}>
            Explore our collection of high-fidelity renders, procedural
            generations, and fully simulated CGI spots.
          </p>
        </header>
      )}

      {/* Grid — packing algorithm lives in AlbumGrid / packAlbumItems */}
      <AlbumGrid
        items={displayData}
        activeAudioId={activeAudioId}
        onToggleAudio={handleToggleAudio}
        onOpenModal={handleOpenModal}
      />

      {/* Modal */}
      <AlbumModal
        isOpen={!!modalVideoId}
        videoId={modalVideoId}
        videos={displayData}
        onClose={handleCloseModal}
        onNavigate={handleNavigate}
      />
    </div>
  );
}