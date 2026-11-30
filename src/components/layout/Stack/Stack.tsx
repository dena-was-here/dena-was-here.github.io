/**
 * Stack: vertical flow with consistent, token-based space between children (gap, not margins).
 *
 * A11y notes:
 * - Use `as="ul"`/`"ol"` when the children are genuinely a list. Bullets are hidden with a
 *   zero-width marker rather than list-style: none, so Safari keeps the list semantics.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import type { Space } from '../../../lib/space';
import { gapClass } from '../space';
import styles from './Stack.module.css';

export interface StackProps {
  space?: Space;
  as?: 'div' | 'ul';
  children: ReactNode;
}

export function Stack({ space = 's', as: Tag = 'div', children }: StackProps) {
  return <Tag className={cx(styles.stack, gapClass(space))}>{children}</Tag>;
}
