import Link from 'next/link';
import styles from './error.module.css';

/**
 * 404. Keeps the cinematic tone and routes the visitor back to the reel.
 */
export default function NotFound() {
  return (
    <main className={styles.wrap}>
      <div className={styles.inner}>
        <span className={styles.code} aria-hidden="true">
          404
        </span>
        <span className={styles.tag}>Frame not found</span>
        <h1 className={styles.h1}>This shot isn&apos;t in the timeline.</h1>
        <p className={styles.lede}>
          The page you&apos;re after doesn&apos;t exist — or it never made the
          final cut.
        </p>
        <div className={styles.actions}>
          <Link href="/" className="btn">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
