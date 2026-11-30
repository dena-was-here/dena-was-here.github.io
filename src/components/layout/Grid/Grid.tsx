/**
 * Grid: intrinsic auto-fit grid. Columns appear and disappear with the space available,
 * with no breakpoints: repeat(auto-fit, minmax(min(100%, min), 1fr)).
 *
 * A11y notes:
 * - DOM order is reading order; the grid never reorders items visually.
 * - `as="ul"`/`"ol"` for collections such as case study cards; list semantics are kept.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import { gapClass } from '../space';
import styles from './Grid.module.css';

export interface GridProps {
  children: ReactNode;
}

export function Grid({ children }: GridProps) {
  return <div className={cx(styles.grid, gapClass('m'))}>{children}</div>;
}
