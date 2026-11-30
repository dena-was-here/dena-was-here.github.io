/**
 * Heading
 *
 * A11y notes:
 * - `level` sets the semantic element (h1-h6). `size` only changes looks.
 *   Pick `level` from the document outline (one h1 per page, no skipped levels),
 *   never from how big you want it to be.
 * - Pass `id` when a section uses it for aria-labelledby.
 */
import type { ReactNode } from 'react';
import styles from './Heading.module.css';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'wordmark' | 'display' | 'xl' | 'l' | 'm' | 's' | 'xs';

const defaultSizeForLevel: Record<HeadingLevel, HeadingSize> = {
  1: 'xl',
  2: 'l',
  3: 'm',
  4: 's',
  5: 'xs',
  6: 'xs',
};

export interface HeadingProps {
  level: HeadingLevel;
  /** Visual size. Defaults to the conventional size for the level. */
  size?: HeadingSize;
  id?: string;
  children: ReactNode;
}

export function Heading({ level, size, id, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  const visualSize = size ?? defaultSizeForLevel[level];
  return (
    <Tag id={id} className={`${styles.heading} ${styles[`size-${visualSize}`]}`}>
      {children}
    </Tag>
  );
}
