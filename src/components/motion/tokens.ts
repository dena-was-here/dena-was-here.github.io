/**
 * Motion tokens for `motion/react`. The ONLY place motion literals are allowed
 * (ESLint enforces this). Mirrors the --duration-* and --ease-* custom properties in
 * src/styles/tokens.css; tokens.test.ts keeps the two in sync.
 */

/** Durations in seconds (motion's unit). */
export const duration = {
  instant: 0,
  fast: 0.15,
  base: 0.3,
  slow: 0.6,
} as const;

/** Cubic-bezier control points. */
export const ease = {
  standard: [0.2, 0, 0, 1],
  outExpo: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** The one standard spring. Use it for anything physical (layout, shared elements). */
export const spring = {
  standard: { type: 'spring', stiffness: 300, damping: 32, mass: 1 },
} as const;

/** Drag-to-pan feel (WorkCanvas). Friction is the share of speed kept per 16ms frame. */
export const pan = {
  friction: 0.94,
  /** Below this speed (px per ms) a fling stops. */
  minSpeed: 0.02,
  /** Pixels the pointer must move before a press becomes a drag (so clicks still click). */
  dragThreshold: 6,
  /** Time constant of the glide that brings a keyboard-focused tile to the centre. */
  glide: duration.base / 3,
} as const;
