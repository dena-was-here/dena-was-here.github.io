/**
 * Stat: one number and what it means ("38% fewer support tickets").
 *
 * A11y notes:
 * - Value and label are one sentence in one <p>, read in order: "38% fewer support tickets".
 *   No separate floating number that makes no sense on its own.
 * - Real, sourced metrics only (BRIEF.md section 10).
 * - Shown as a card (tinted panel, one decorative pixel). Put several in `Stats` to sit
 *   them side by side as a list.
 */
import type { ReactNode } from 'react';
import styles from './Stat.module.css';

export interface StatProps {
  value: ReactNode;
  label: ReactNode;
}

export function Stat({ value, label }: StatProps) {
  return (
    <p className={styles.stat}>
      <span className={styles.value}>{value}</span> <span className={styles.label}>{label}</span>
    </p>
  );
}
