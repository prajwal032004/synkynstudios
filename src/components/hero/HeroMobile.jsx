'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { VIDEO } from '@/lib/constants';
import { useVideoAutoplay } from '@/hooks/useVideoAutoplay';
import { Button } from '@/components/ui/Button';
import styles from './HeroMobile.module.css';

/**
 * Mobile hero (shown <= 768px). A dedicated fullscreen vertical video with a
 * radial scrim and centered title; the navbar (z-100) stays visible above it.
 * No scroll engine here — it's a single 100svh panel.
 */
export function HeroMobile() {
  const videoRef = useRef(null);
  useVideoAutoplay(videoRef);

  return (
    <section className={styles.hero} aria-label="SynKyn showreel">
      <video
        ref={videoRef}
        className={styles.video}
        src={VIDEO.mobile}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload"
        aria-hidden="true"
      />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <span className={styles.logo}>
          <Image
            src="/logo.png"
            alt="SynKyn Studios"
            width={250}
            height={82}
            priority
          />
        </span>
        <h1 className={styles.title}>AI-Native Film &amp; Ad Production</h1>
        <p className={styles.sub}>Creating cinematic worlds with AI</p>

        <div className={styles.cta}>
          <Button href="#reel" variant="ghost" icon="play" iconPosition="leading">
            Watch reel
          </Button>
          <Button href="#contact" icon="arrow">
            Start a project
          </Button>
        </div>
      </div>

      <div className={styles.cue} aria-hidden="true">
        <span className={styles.mouse} />
        <span>Scroll</span>
      </div>
    </section>
  );
}
