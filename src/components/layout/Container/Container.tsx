/**
 * Container: centres content and caps its width, with fluid side gutters.
 *
 * A11y notes:
 * - Pure layout: a plain div, never a landmark.
 * - Widths cap the line length on huge screens: `content` for text, `wide` for imagery.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Container.module.css';

export type ContainerWidth = 'content' | 'wide';

export interface ContainerProps {
  width?: ContainerWidth;
  children: ReactNode;
}

export function Container({ width = 'content', children }: ContainerProps) {
  return <div className={cx(styles.container, styles[width])}>{children}</div>;
}
