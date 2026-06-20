'use client';

import { useState } from 'react';
import { reel, plateLooks } from '@/data/reel';
import styles from './ReelSection.module.css';

function SoundOnIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function SoundOffIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

export function ReelGrid() {
  const [activeAudioId, setActiveAudioId] = useState(null);

  const toggleAudio = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveAudioId(activeAudioId === id ? null : id);
  };

  return (
    <div className={styles.grid}>
      {reel.map((shot) => {
        const isUnmuted = activeAudioId === shot.slate;
        
        return (
          <article
            key={shot.slate}
            className={`${styles.shot} ${styles[shot.ar]} reveal`}
          >
            <span
              className={styles.plate}
              style={{ backgroundImage: plateLooks[shot.look] }}
              aria-hidden="true"
            />
            
            {shot.video && (
              <video
                className={styles.video}
                src={shot.video}
                autoPlay
                loop
                muted={!isUnmuted}
                playsInline
              />
            )}
            
            <button 
              className={styles.muteBtn} 
              onClick={(e) => toggleAudio(shot.slate, e)}
              aria-label={isUnmuted ? "Mute video" : "Unmute video"}
            >
              {isUnmuted ? <SoundOnIcon /> : <SoundOffIcon />}
            </button>

            <span className={styles.slate}>
              <em>{shot.slate}</em> {shot.label}
              <span className={styles.ratio}>{shot.ratio}</span>
            </span>
          </article>
        );
      })}
    </div>
  );
}
