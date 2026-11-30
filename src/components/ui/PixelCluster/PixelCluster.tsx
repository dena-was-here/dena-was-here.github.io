/**
 * PixelCluster: a scatter of square pixels (square on purpose, the one exception to
 * "no hard corners": Dena, 2026-11-19), dense in one corner and thinning out, in
 * the teal-and-pink palette from Dena's CV. Pure decoration.
 *
 * A11y notes:
 * - aria-hidden, with nothing focusable or informative inside. Never put meaning in it.
 * - Drawn from a seed, so the prerendered HTML and the hydrated page match exactly.
 * - All motion is CSS, inside `prefers-reduced-motion: no-preference`: pixels pop in from
 *   the dense corner, a few twinkle, and a pointer leaves a fading pink trail. Under reduce
 *   the pixels are simply there and nothing moves.
 * - Twinkling stops by itself within about five seconds (WCAG 2.2.2) and only starts again
 *   while a pointer rests on the cluster, which is the visitor's own doing.
 * - Hover-only fun with no touch or keyboard equivalent, which is fine for decoration:
 *   nothing is lost without it.
 * - Its width is capped at --pixel-share of the container (default: all of it).
 * - `tone="accent"` draws it in shades of the surrounding --color-accent (a case study's
 *   colour) instead of the site palette. Colour never carries meaning here.
 */
import type { CSSProperties } from 'react';
import { cx } from '../../../lib/cx';
import { clusterCells } from '../../../lib/pixels';
import styles from './PixelCluster.module.css';

export interface PixelClusterProps {
  cols: number;
  rows: number;
  /** Change it for a different arrangement. */
  seed?: number;
  /** Pixel size: m (22px) or l (16px on a phone to 26px on a big screen). */
  size?: 'm' | 'l';
  /** The dense corner. */
  anchor?: 'top-end' | 'bottom-end';
  /** The site's teal-and-pink palette, or shades of the surrounding accent colour. */
  tone?: 'palette' | 'accent';
}

export function PixelCluster({
  cols,
  rows,
  seed = 1,
  size = 'l',
  anchor = 'top-end',
  tone = 'palette',
}: PixelClusterProps) {
  const cells = clusterCells(seed, cols, rows, anchor);
  return (
    <div
      className={cx(styles.cluster, styles[`size-${size}`], tone === 'accent' && styles.accent)}
      style={{ '--cols': cols } as CSSProperties}
      aria-hidden="true"
      data-pixels=""
    >
      {cells.map((cell, index) => (
        <span
          // A fixed grid that never reorders, so the index is each cell's identity.
          key={index}
          className={styles.cell}
          data-tone={cell.tone || undefined}
          data-twinkle={cell.twinkle || undefined}
          style={{ '--order': cell.order } as CSSProperties}
        />
      ))}
    </div>
  );
}
