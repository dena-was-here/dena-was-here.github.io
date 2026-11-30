/**
 * SkipLink
 *
 * A11y notes:
 * - Must be the first focusable element on every page (the root layout renders it).
 * - Off-screen until focused, then fully visible with a 44px minimum target.
 * - Points at <main id="main" tabIndex={-1}>, so focus really moves there.
 */
import type { ReactNode } from 'react';
import styles from './SkipLink.module.css';

export interface SkipLinkProps {
  /** id of the element to skip to. */
  targetId: string;
  children: ReactNode;
}

export function SkipLink({ targetId, children }: SkipLinkProps) {
  return (
    <a className={styles.skipLink} href={`#${targetId}`}>
      {children}
    </a>
  );
}
