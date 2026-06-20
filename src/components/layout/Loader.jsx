'use client';

import Image from 'next/image';
import styles from './Loader.module.css';

/**
 * Intro loader. Presentational: the progress value, phase, and the logo ref
 * (for the FLIP hand-off to the navbar) are all supplied by `useLoader` in the
 * shell. Splits open once `phase` reaches 'open'; unmounts when 'done'.
 *
 * @param {object} props
 * @param {number} props.progress   0–100
 * @param {'loading'|'animating'|'open'|'done'} props.phase
 * @param {React.RefObject<HTMLImageElement>} props.logoRef
 * @param {React.RefObject<HTMLCanvasElement>} props.canvasRef
 */
export function Loader({ progress, phase, logoRef, canvasRef }) {
  if (phase === 'done') return null;

  const isOpen = phase === 'open';
  const isClosing = phase !== 'loading';
  const pct = String(Math.round(progress)).padStart(2, '0');

  return (
    <div
      className={`${styles.loader}${isClosing ? ` ${styles.closing}` : ''}${isOpen ? ` ${styles.open}` : ''}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      aria-label="Loading SynKyn Studios"
    >
      <div className={`${styles.panel} ${styles.top}`} aria-hidden="true" />
      <div className={`${styles.panel} ${styles.bottom}`} aria-hidden="true" />

      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <div className={styles.stack}>
        <span className={styles.tag}>AI-Native Production</span>
        <span className={styles.logo}>
          <Image
            ref={logoRef}
            src="/logo.png"
            alt="SynKyn Studios"
            width={340}
            height={111}
            priority
          />
        </span>
        <div className={styles.bar} aria-hidden="true">
          <i style={{ right: `${100 - progress}%` }} />
        </div>
        <span className={styles.pct}>{pct}%</span>
      </div>
    </div>
  );
}
