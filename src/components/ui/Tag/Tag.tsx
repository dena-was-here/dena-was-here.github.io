/**
 * Tag: a small static label (tools, disciplines). Not interactive.
 *
 * Three looks, one job each (Dena, 2026-12-06): pill buttons act, tinted chip tiles with an
 * arrow go somewhere, and Tags, a pixel and plain text with no box, only label.
 *
 * `size="large"` is for a short, prominent set, like the job titles under the home page's
 * heading (Dena, 2026-12-07): bigger text in the body colour, with a full-size pixel.
 *
 * A11y notes:
 * - The pixel is decoration (an empty ::before), so nothing extra is read out.
 * - Plain text in a <span>; put groups of tags in a list (Cluster as="ul") so screen readers
 *   announce how many there are.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Tag.module.css';

export interface TagProps {
  children: ReactNode;
  /** small (default) for tools and disciplines; large for a short, prominent set. */
  size?: 'small' | 'large';
}

export function Tag({ children, size = 'small' }: TagProps) {
  return <span className={cx(styles.tag, size === 'large' && styles.large)}>{children}</span>;
}
