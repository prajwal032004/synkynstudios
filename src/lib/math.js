// Tiny, dependency-free math helpers used across the animation engines.
// Kept pure and side-effect-free so they can be unit-tested or tree-shaken.

/** Clamp `value` into the inclusive [min, max] range. */
export function clamp(value, min = 0, max = 1) {
  if (Number.isNaN(value)) return min;
  return value < min ? min : value > max ? max : value;
}

/** Linear interpolation between `a` and `b` by `t` (0..1). */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Hermite smoothstep easing on a 0..1 input. */
export function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

/** Map `value` from one range to another, optionally clamped. */
export function mapRange(value, inMin, inMax, outMin, outMax, doClamp = true) {
  const span = inMax - inMin;
  if (span === 0) return outMin;
  const t = (value - inMin) / span;
  const eased = doClamp ? clamp(t, 0, 1) : t;
  return outMin + eased * (outMax - outMin);
}

/** Round to a fixed number of decimals (avoids long FP transform strings). */
export function round(value, decimals = 3) {
  const f = 10 ** decimals;
  return Math.round(value * f) / f;
}
