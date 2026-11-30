/**
 * Prose: long-form reading text (case study bodies, about copy). Caps the measure at a
 * readable line length and spaces flow content with gap.
 *
 * A11y notes:
 * - Styles only; it adds no semantics. The MDX element map renders kit components inside it.
 * - Measure stays around 45-75 characters at every width, which helps reading and zoom.
 */
import type { ReactNode } from 'react';
import styles from './Prose.module.css';

export interface ProseProps {
  children: ReactNode;
}

export function Prose({ children }: ProseProps) {
  return <div className={styles.prose}>{children}</div>;
}
