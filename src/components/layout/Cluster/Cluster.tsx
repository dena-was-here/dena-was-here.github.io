/**
 * Cluster: a wrapping row of items (tags, buttons, meta). Wraps instead of overflowing.
 *
 * A11y notes:
 * - Visual order always equals DOM order (no row-reverse), so reading and tab order match.
 * - `as="ul"` keeps list semantics without bullets (zero-width marker, not list-style: none).
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import type { Space } from '../../../lib/space';
import { gapClass } from '../space';
import styles from './Cluster.module.css';

export interface ClusterProps {
  space?: Space;
  as?: 'div' | 'ul';
  children: ReactNode;
}

export function Cluster({ space = 's', as: Tag = 'div', children }: ClusterProps) {
  return <Tag className={cx(styles.cluster, gapClass(space))}>{children}</Tag>;
}
