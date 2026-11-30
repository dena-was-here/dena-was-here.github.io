/**
 * Turns a motion spring into a CSS easing, so CSS and View Transitions can move exactly like
 * motion/react does without loading it. The spring's path from rest to its target is sampled
 * into a `linear()` curve, run over the time it takes to settle.
 *
 * Used by tokens.test.ts to check --ease-spring and --duration-spring in tokens.css still
 * match spring.standard. Change the spring, run the test, and paste in what it expects.
 */
interface Spring {
  stiffness: number;
  damping: number;
  mass: number;
}

/** Settled: within this share of the distance (0.1%), well under a pixel on screen. */
const SETTLED = 0.001;
const POINTS = 24;

/** How far along (0 to 1) the spring is at `t` seconds. Covers bouncy and non-bouncy springs. */
function progress({ stiffness, damping, mass }: Spring, t: number): number {
  const natural = Math.sqrt(stiffness / mass);
  const ratio = damping / (2 * Math.sqrt(stiffness * mass));
  if (ratio >= 1) {
    // Critically damped or slower: no wobble at all.
    return 1 - Math.exp(-natural * t) * (1 + natural * t);
  }
  const wobble = natural * Math.sqrt(1 - ratio * ratio);
  const decay = Math.exp(-ratio * natural * t);
  return 1 - decay * (Math.cos(wobble * t) + ((ratio * natural) / wobble) * Math.sin(wobble * t));
}

export function springEasing(spring: Spring): { durationMs: number; easing: string } {
  let seconds = 0;
  while (Math.abs(1 - progress(spring, seconds)) > SETTLED) seconds += 0.001;
  const durationMs = Math.round(seconds * 100) * 10;
  const points = Array.from({ length: POINTS + 1 }, (_, i) => {
    if (i === 0) return '0';
    if (i === POINTS) return '1';
    return String(Math.round(progress(spring, ((i / POINTS) * durationMs) / 1000) * 1000) / 1000);
  });
  return { durationMs, easing: `linear(${points.join(', ')})` };
}
