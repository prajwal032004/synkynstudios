import styles from './Atmosphere.module.css';

/**
 * Persistent ambient layers: the drifting-particle fx canvas, the radial
 * vignette, and the animated film grain. Purely presentational — the particle
 * engine is owned by the shell so a single rAF loop can paint both this canvas
 * and the loader's. All layers are pointer-transparent and aria-hidden.
 *
 * @param {object} props
 * @param {React.RefObject<HTMLCanvasElement>} props.fxRef
 */
export function Atmosphere({ fxRef }) {
  return (
    <>
      <canvas ref={fxRef} className={styles.fxCanvas} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
    </>
  );
}
