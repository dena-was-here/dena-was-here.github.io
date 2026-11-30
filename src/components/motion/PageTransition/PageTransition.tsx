/**
 * PageTransition: the motion between routes (Dena, 2026-11-20). A full-screen grid of square
 * tiles, about half white and half in the pixel palette, fades out one by one in a random
 * order to reveal the new page. Opacity only, about 0.8s. Reduced motion: no tiles, and a
 * shorter fade of the page itself.
 *
 * Plain CSS keyframes, keyed on the route, using the motion tokens. It runs on every page,
 * so it deliberately doesn't load the animation library (BRIEF.md 7: keep heavy animation
 * code out of the shared bundle).
 *
 * A11y notes:
 * - The old page is swapped out instantly (no exit animation), so there is only ever one
 *   page, one h1 and one set of landmarks in the DOM.
 * - Never blocks: the new page is in the DOM straight away, the curtain is aria-hidden and
 *   pointer-events: none the whole time, and the whole thing is under a second. Tiles rest
 *   at opacity 0, so if the animation can't run they never cover anything.
 * - Nothing animates on first load, so the prerendered HTML has no hidden-until-animated
 *   content.
 */
import { useState, type CSSProperties, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion';
import { cx } from '../../../lib/cx';
import { seeded } from '../../../lib/pixels';
import styles from './PageTransition.module.css';

/** 96 tiles: 12 x 8 on landscape screens, 8 x 12 on portrait ones (in CSS). */
const TILE_COUNT = 96;
/** Delay buckets, 0 to 15, so the dissolve stays well under a second. */
const STEPS = 16;
const TONE_CHANCE = 0.45;

/** A fixed scramble: same tiles every time, so it looks deliberate, not noisy. */
const TILES = (() => {
  const rand = seeded(42);
  return Array.from({ length: TILE_COUNT }, () => {
    const toned = rand() < TONE_CHANCE;
    const tone = toned ? (rand() < 0.15 ? 7 : 1 + Math.floor(rand() * 6)) : 0;
    // Coloured tiles linger a few steps longer, so the colour is the last thing to go.
    const step = Math.min(STEPS - 1, Math.floor(rand() * (STEPS - 4)) + (toned ? 4 : 0));
    return { tone, step };
  });
})();

export interface PageTransitionProps {
  /** Changes on navigation (usually the pathname). */
  transitionKey: string;
  /** Marks the curtain for tests (data-page-transition). */
  name?: string;
  children: ReactNode;
}

export function PageTransition({ transitionKey, name = 'page', children }: PageTransitionProps) {
  const reduceMotion = usePrefersReducedMotion();
  // Nothing animates on first load (that page is already there). After the first
  // navigation, every page arrives with the transition, including the one we loaded on.
  const [firstKey] = useState(transitionKey);
  const [navigated, setNavigated] = useState(false);
  if (!navigated && transitionKey !== firstKey) setNavigated(true);
  const arriving = navigated || transitionKey !== firstKey;
  const curtain = arriving && !reduceMotion;

  return (
    <>
      {curtain ? (
        <div
          key={`curtain-${transitionKey}`}
          className={styles.pixels}
          aria-hidden="true"
          data-page-transition={name}
        >
          {TILES.map((tile, index) => (
            <span
              // A fixed grid that never reorders, so the index is each tile's identity.
              key={index}
              className={styles.tile}
              data-tone={tile.tone || undefined}
              style={{ '--step': tile.step } as CSSProperties}
            />
          ))}
        </div>
      ) : null}
      <div key={`page-${transitionKey}`} className={cx(styles.page, arriving && styles.arriving)}>
        {children}
      </div>
    </>
  );
}
