/**
 * Spacer: an explicit, token-sized vertical gap, for the rare spot where a parent's gap
 * can't express it. Prefer Stack's `space` first.
 *
 * A11y notes:
 * - aria-hidden and empty: never focusable, never read.
 */
import { cx } from '../../../lib/cx';
import type { Space } from '../../../lib/space';
import styles from './Spacer.module.css';

export interface SpacerProps {
  size: Space;
}

export function Spacer({ size }: SpacerProps) {
  return <div aria-hidden="true" className={cx(styles.spacer, styles[`size-${size}`])} />;
}
