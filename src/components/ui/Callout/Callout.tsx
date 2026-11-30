/**
 * Callout: pulls one point out of a case study so it catches the eye when scrolling:
 * a card with a small cluster of the study's pixels in the corner.
 *
 * A11y notes:
 * - role="note": supplementary content, announced as such, not a landmark.
 * - What it is comes from its text, never from colour alone.
 * - The pixels are decorative and hidden from assistive tech (PixelCluster).
 */
import type { ReactNode } from 'react';
import { PixelCluster } from '../PixelCluster';
import styles from './Callout.module.css';

export interface CalloutProps {
  title?: ReactNode;
  children: ReactNode;
}

export function Callout({ title, children }: CalloutProps) {
  return (
    <div role="note" className={styles.callout}>
      <div className={styles.art}>
        <PixelCluster cols={4} rows={3} seed={5} size="m" anchor="top-end" tone="accent" />
      </div>
      {title ? <p className={styles.title}>{title}</p> : null}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
