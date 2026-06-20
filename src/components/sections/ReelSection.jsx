import { AlbumView } from '@/components/album/AlbumView';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import styles from './ReelSection.module.css';

/**
 * "Selected frames" — a masonry of gradient "plates" standing in for footage
 * stills, each labelled with its delivery ratio. Footprint (wide/tall/half)
 * comes from the `ar` field on each reel item.
 */
export function ReelSection() {
  return (
    <section id="reel" className={`section below-fold ${styles.wrap}`}>
      <div className="reveal">
        <Eyebrow>Selected frames</Eyebrow>
        <h2 className={styles.h2}>The reel speaks in frames.</h2>
        <p className={styles.lede}>
          A few stills from recent work. Each slot is labelled with its delivery
          ratio — swap these plates for your own renders.
        </p>
      </div>

      <AlbumView limit={4} hideHeader />

      <div className={styles.foot}>
        <Button href="/album" variant="ghost" icon="play" iconPosition="leading">
          Reels album
        </Button>
      </div>
    </section>
  );
}
