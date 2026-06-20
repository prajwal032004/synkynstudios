import { SITE } from '@/lib/constants';
import styles from './Footer.module.css';

/**
 * Site footer: copyright, the studio's tagline, social link, and a back-to-top
 * anchor. Purely static.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 SynKyn Studios</span>
      <span className={styles.tagline}>AI-generated. Human-directed.</span>
      <span className={styles.right}>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href="#top">Back to top ↑</a>
      </span>
    </footer>
  );
}
