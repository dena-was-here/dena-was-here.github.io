/**
 * Eyebrow: a short label above a heading ("Case study", "Selected work").
 *
 * A11y notes:
 * - A plain <p>, not a heading, so it doesn't pollute the outline.
 * - Keep it to a few words: it's letter-spaced uppercase, which is hard to read at length
 *   (BRIEF.md section 6). Real text in the DOM, uppercased only in CSS.
 */
import type { ReactNode } from 'react';
import styles from './Eyebrow.module.css';

export interface EyebrowProps {
  children: ReactNode;
}

export function Eyebrow({ children }: EyebrowProps) {
  return <p className={styles.eyebrow}>{children}</p>;
}
