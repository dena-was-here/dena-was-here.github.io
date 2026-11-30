/**
 * PixelMark: Dena's logo. Four pixels from the palette in a 2x2 square, like a tiny corner
 * cluster. Sits before the site name; twinkles while the name is hovered (a small Easter egg).
 *
 * A11y notes:
 * - Decorative: aria-hidden; the site name beside it is the words.
 * - The twinkle only runs while its parent is hovered (or keyboard-focused, if it's ever in a
 *   link), never on its own, and only when the visitor hasn't asked for reduced motion.
 * - Square pixels keep their palette colours in forced-colours mode (they're decoration).
 */
import type { CSSProperties } from 'react';
import styles from './PixelMark.module.css';

/** Column, row and palette tone of each pixel (1 to 8, as in PixelCluster). A 2 x 2 square,
 *  pink at top right like the corner clusters (Dena, 2026-12-01; it was a staggered S). */
const CELLS = [
  { col: 1, row: 1, tone: 4, flicker: 6 },
  { col: 2, row: 1, tone: 7, flicker: 8 },
  { col: 1, row: 2, tone: 1, flicker: 3 },
  { col: 2, row: 2, tone: 3, flicker: 1 },
] as const;

export function PixelMark() {
  return (
    <span className={styles.mark} aria-hidden="true" data-pixel-mark="">
      {CELLS.map((cell, index) => (
        <span
          key={`${String(cell.col)}-${String(cell.row)}`}
          className={styles.cell}
          data-tone={cell.tone}
          data-flicker={cell.flicker}
          style={{ '--col': cell.col, '--row': cell.row, '--i': index } as CSSProperties}
        />
      ))}
    </span>
  );
}
