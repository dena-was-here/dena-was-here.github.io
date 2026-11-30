/**
 * Parallax: a subtle drift on an image as the page scrolls past it.
 *
 * A11y notes:
 * - Decorative motion only; the image (and its alt text) is unchanged.
 * - CSS scroll-driven animation as progressive enhancement, under prefers-reduced-motion:
 *   no-preference only. Reduced motion: the image sits still. No JS scroll listeners.
 * - Small travel (one token) so it reads as depth, not as the page moving under you.
 */
import type { ReactNode } from 'react';
import styles from './Parallax.module.css';

export interface ParallaxProps {
  children: ReactNode;
}

export function Parallax({ children }: ParallaxProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.layer}>{children}</div>
    </div>
  );
}
