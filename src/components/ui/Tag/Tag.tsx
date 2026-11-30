/**
 * Tag: a small static label (tools, disciplines). Not interactive.
 *
 * A11y notes:
 * - Plain text in a <span>; put groups of tags in a list (Cluster as="ul") so screen readers
 *   announce how many there are.
 */
import type { ReactNode } from 'react';
import styles from './Tag.module.css';

export interface TagProps {
  children: ReactNode;
}

export function Tag({ children }: TagProps) {
  return <span className={styles.tag}>{children}</span>;
}
