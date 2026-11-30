/**
 * Stagger: a list whose items reveal one after another as they scroll in.
 *
 * A11y notes:
 * - Renders the list itself (ul/ol, list semantics kept), so semantics stay intact; items are
 *   plain <li>s you pass in.
 * - Same rules as Reveal: content always present, CSS scroll-driven enhancement only,
 *   nothing moves under reduced motion. Offsets repeat every three items, so long lists
 *   never wait on a long cascade.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Stagger.module.css';

export interface StaggerProps {
  as?: 'ul' | 'ol';
  /** Lay items out as an auto-fit grid instead of a column. */
  layout?: 'stack' | 'grid';
  children: ReactNode;
}

export function Stagger({ as: Tag = 'ul', layout = 'stack', children }: StaggerProps) {
  return <Tag className={cx(styles.stagger, styles[layout])}>{children}</Tag>;
}
