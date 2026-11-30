/**
 * List: a bulleted ul with consistent spacing. Children are <li> elements.
 *
 * A11y notes:
 * - `plain`, `inline` and `pixel` hide bullets with a zero-width marker instead of
 *   list-style: none, so Safari keeps list semantics without needing role="list".
 * - `pixel` draws its square bullets in CSS: decorative, never announced.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './List.module.css';

export interface ListProps {
  variant?: 'bullet' | 'pixel';
  children: ReactNode;
}

export function List({ variant = 'bullet', children }: ListProps) {
  return <ul className={cx(styles.list, styles[variant])}>{children}</ul>;
}
