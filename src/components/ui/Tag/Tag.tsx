/**
 * Tag: a small static label (tools, disciplines). Not interactive.
 *
 * Three looks, one job each (Dena, 2026-12-06): pill buttons act, tinted chip tiles with an
 * arrow go somewhere, and Tags, a pixel and plain text with no box, only label.
 *
 * A11y notes:
 * - The pixel is decoration (an empty ::before), so nothing extra is read out.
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
