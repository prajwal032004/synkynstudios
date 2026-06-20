import { SITE } from '@/lib/constants';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import styles from './ContactSection.module.css';

/**
 * "Roll camera" — the closing CTA. A bordered panel with a soft volt glow,
 * a centred eyebrow/heading/lede, and the two primary actions.
 */
export function ContactSection() {
  return (
    <section id="contact" className={`section below-fold ${styles.wrap}`}>
      <div className={`${styles.panel} reveal`}>
        <Eyebrow center>Roll camera</Eyebrow>
        <h2 className={styles.h2}>Have a film or a campaign in mind?</h2>
        <p className={styles.lede}>
          Send the brief, the mood, or just the one-line idea. We&apos;ll come
          back with a look, a timeline, and a number.
        </p>
        <div className={styles.cta}>
          <Button href={`mailto:${SITE.email}`} icon="envelope" iconPosition="leading">
            {SITE.email}
          </Button>
          <Button href="#reel" variant="ghost" icon="play" iconPosition="leading">
            Watch the frames
          </Button>
        </div>
      </div>
    </section>
  );
}
