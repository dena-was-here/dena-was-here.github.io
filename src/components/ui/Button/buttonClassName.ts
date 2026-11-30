/**
 * The button look as a class name, so Link, DownloadLink and IconButton can share it
 * without copying CSS. Kept apart from Button.tsx on purpose: importing it must not pull
 * React Aria's Button into pages that only have links (every page has links).
 */
import { cx } from '../../../lib/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export function buttonClassName(variant: ButtonVariant, ...extra: (string | undefined)[]): string {
  return cx(styles.button, styles[variant], ...extra);
}
