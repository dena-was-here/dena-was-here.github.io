/**
 * Stats: key number cards side by side, wrapping onto new rows as space runs out.
 *
 * A11y notes:
 * - A real list (<ul>), one <li> per Stat, so screen readers announce how many key numbers
 *   there are. Bullets are hidden with a zero-width marker instead of list-style: none, so
 *   Safari keeps list semantics without needing role="list". Reading order is the visual order.
 * - Intrinsic grid: no breakpoints, the cards rearrange themselves.
 */
import { Children, type ReactNode } from 'react';
import styles from './Stats.module.css';

export interface StatsProps {
  /** Stat components. */
  children: ReactNode;
}

export function Stats({ children }: StatsProps) {
  return (
    <ul className={styles.stats}>
      {Children.map(children, (child) => (child ? <li>{child}</li> : null))}
    </ul>
  );
}
