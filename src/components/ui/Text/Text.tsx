/**
 * Text: body copy outside Prose. Size and tone only; no margins (parents space it).
 *
 * A11y notes:
 * - Renders <p> by default. Use `as="span"` only inside another text element.
 * - `muted` tone still meets 4.5:1 on every surface (see contrast.manifest.ts).
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Text.module.css';

export interface TextProps {
  size?: 'small' | 'base' | 'lead';
  tone?: 'default' | 'muted';
  as?: 'p' | 'span';
  children: ReactNode;
}

export function Text({ size = 'base', tone = 'default', as: Tag = 'p', children }: TextProps) {
  return (
    <Tag className={cx(styles.text, styles[`size-${size}`], styles[`tone-${tone}`])}>
      {children}
    </Tag>
  );
}
