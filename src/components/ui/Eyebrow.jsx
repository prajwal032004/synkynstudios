import styles from './Eyebrow.module.css';

/**
 * Small mono label that sits above a section heading. The leading wedge and
 * trailing rule are drawn via ::before/::after in CSS.
 *
 * @param {object}  props
 * @param {boolean} [props.center] centre-align (wedge + symmetric rule)
 */
export function Eyebrow({ children, center = false }) {
  return (
    <span className={`${styles.eyebrow}${center ? ` ${styles.center}` : ''}`}>
      {children}
    </span>
  );
}
