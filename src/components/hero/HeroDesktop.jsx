'use client';

import Image from 'next/image';
import { VIDEO, HERO_PROMPTS } from '@/lib/constants';
import { useHeroZoom } from '@/hooks/useHeroZoom';
import { useTimecode } from '@/hooks/useTimecode';
import { useTypingPrompt } from '@/hooks/useTypingPrompt';
import { useVideoAutoplay } from '@/hooks/useVideoAutoplay';
import { Button } from '@/components/ui/Button';
import styles from './HeroDesktop.module.css';

/**
 * Desktop hero (hidden < 768px). A framed, chromed "player" that sits in a
 * tall sticky scroll region: it tilts toward the cursor, then zooms on scroll
 * until its sides meet the viewport edges and holds — never going fullscreen.
 * Inner layers parallax for depth. All motion comes from useHeroZoom; this
 * component is just the markup + the small text engines (timecode, typing).
 */
export function HeroDesktop() {
  const {
    heroRef,
    stickyRef,
    frameRef,
    videoRef,
    glareRef,
    overlayRef,
    overlayInnerRef,
    promptInnerRef,
    cueRef,
  } = useHeroZoom();

  const timecode = useTimecode();
  const typed = useTypingPrompt(HERO_PROMPTS);
  useVideoAutoplay(videoRef);

  return (
    <section className={styles.hero} ref={heroRef} aria-label="SynKyn showreel">
      <div className={styles.sticky} ref={stickyRef}>
        <div className={styles.frame} ref={frameRef}>
          {/* Top camera chrome */}
          <div className={`${styles.chrome} ${styles.chromeTop}`}>
            <span className={styles.tc}>{timecode}</span>
            <span>
              REC <span className={styles.rec}>●</span> 2.39:1 24FPS
            </span>
          </div>

          <div className={styles.screen}>
            <video
              ref={videoRef}
              className={styles.video}
              src={VIDEO.desktop}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controlsList="nodownload"
              aria-hidden="true"
            />

            <div className={styles.glare} ref={glareRef} aria-hidden="true" />

            {/* Scrim + title that fade out as the frame fills the screen */}
            <div className={styles.overlay} ref={overlayRef}>
              <div className={styles.overlayInner} ref={overlayInnerRef}>
                <span className={styles.logo}>
                  <Image
                    src="/logo.png"
                    alt="SynKyn Studios"
                    width={330}
                    height={108}
                    priority
                  />
                </span>
                <p className={styles.value}>
                  We direct AI like a cinematographer directs light —{' '}
                  <b>films, ads, and worlds, graded like film.</b>
                </p>
                <div className={styles.cta}>
                  <Button href="#contact" icon="arrow">
                    Start a project
                  </Button>
                  <Button href="#reel" variant="ghost" icon="play" iconPosition="leading">
                    Watch the reel
                  </Button>
                </div>
              </div>
            </div>

            {/* Bottom prompt bar with the typing line */}
            <div className={styles.prompt}>
              <div className={styles.promptInner} ref={promptInnerRef}>
                <span className={styles.promptLabel}>&gt; prompt:</span>
                <span className={styles.typed}>
                  {typed}
                  <span className={styles.cursor} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          {/* Bottom camera chrome */}
          <div className={`${styles.chrome} ${styles.chromeBottom}`}>
            <span>A-CAM · PROMPT 001</span>
            <span>GRADE: VOLT / INK</span>
          </div>
        </div>

        <div className={styles.cue} ref={cueRef} aria-hidden="true">
          <span>Scroll</span>
          <span className={styles.cueLine} />
        </div>
      </div>
    </section>
  );
}
