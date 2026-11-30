/**
 * MonoLabel: small meta text with tabular figures (dates, specs, labels).
 *
 * A11y notes:
 * - Inline <span>, no semantics. Wrap dates in <time dateTime> inside it.
 * - Small but never below --step--1, and colour still passes 4.5:1.
 */
import type { ReactNode } from 'react';
import styles from './MonoLabel.module.css';

export interface MonoLabelProps {
  children: ReactNode;
}

export function MonoLabel({ children }: MonoLabelProps) {
  return <span className={styles.label}>{children}</span>;
}
