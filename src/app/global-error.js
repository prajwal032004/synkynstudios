'use client';

import { useEffect } from 'react';

/**
 * Global error boundary. This is the last line of defence: it catches errors
 * that escape the root layout itself, so it must render its own <html>/<body>.
 * Styling is inlined because the global stylesheet may not have loaded.
 */
export default function GlobalError({ error, reset }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('[SynKyn] global error:', error);
    }
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#070707',
          color: '#f2efe3',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ maxWidth: 520 }}>
          <p
            style={{
              fontFamily: 'monospace',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontSize: '0.72rem',
              color: '#f2d500',
              marginBottom: '1rem',
            }}
          >
            Cut — something broke on set
          </p>
          <h1
            style={{
              fontSize: 'clamp(1.6rem, 5vw, 2.4rem)',
              fontStyle: 'italic',
              fontWeight: 800,
              lineHeight: 1.1,
              margin: '0 0 1rem',
            }}
          >
            Something went seriously wrong.
          </h1>
          <p style={{ color: '#97958a', margin: '0 0 1.6rem' }}>
            The page failed to load. Please reload to try again.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              fontFamily: 'monospace',
              fontSize: '0.78rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#070707',
              background: '#f2d500',
              border: '1px solid #f2d500',
              borderRadius: 2,
              padding: '0.85rem 1.5rem',
              cursor: 'pointer',
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
