'use client';

import { useEffect } from 'react';
import styles from './error.module.css';

/**
 * Route-segment error boundary. Catches render/runtime errors thrown anywhere
 * in the page subtree, shows a calm on-brand recovery screen, and offers a
 * reset (re-render) plus a hard reload. The navbar/footer shell is replaced
 * here because the error occurred inside it; we keep this self-contained.
 */
export default function Error({ error, reset }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('[SynKyn] route error:', error);
    }
  }, [error]);

  return (
    <main className={styles.wrap}>
      <div className={styles.inner}>
        <span className={styles.tag}>Cut — something broke on set</span>
        <h1 className={styles.h1}>We hit a snag rendering this frame.</h1>
        <p className={styles.lede}>
          The error has been logged. Try the take again, or reload the page.
        </p>
        <div className={styles.actions}>
          <button type="button" className="btn" onClick={() => reset()}>
            Try again
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              if (typeof window !== 'undefined') window.location.reload();
            }}
          >
            Reload page
          </button>
        </div>
      </div>
    </main>
  );
}
