/**
 * Card: a surface that groups related content. Adapts to its own width (container queries),
 * not the viewport's.
 *
 * A11y notes:
 * - `as="article"` for self-contained items (a post, a project); `div` otherwise.
 * - A card is not a link. If the whole card should be clickable, put one real Link in its
 *   heading and set `linked`: the link's hit area stretches over the card, while the DOM
 *   keeps a single, well-named link (no nested interactive elements).
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Card.module.css';

export interface CardProps {
  as?: 'div' | 'article' | 'li';
  tone?: 'raised' | 'sunken' | 'outline';
  /** Stretch the first link inside over the whole card. */
  linked?: boolean;
  children: ReactNode;
}

export function Card({ as: Tag = 'div', tone = 'raised', linked = false, children }: CardProps) {
  return (
    <Tag className={cx(styles.card, styles[tone], linked && styles.linked)}>
      <div className={styles.inner}>{children}</div>
    </Tag>
  );
}
