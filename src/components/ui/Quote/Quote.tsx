/**
 * Quote: a pull quote or real testimonial, with attribution.
 *
 * A11y notes:
 * - <figure> with <blockquote> and a <figcaption> for the attribution, so the source is
 *   tied to the quote.
 * - Only real quotes from real people (BRIEF.md section 10: never invent testimonials).
 */
import type { ReactNode } from 'react';
import styles from './Quote.module.css';

export interface QuoteProps {
  children: ReactNode;
  /** Who said it. */
  attribution?: ReactNode;
  /** Their role or context. */
  byline?: ReactNode;
}

export function Quote({ children, attribution, byline }: QuoteProps) {
  return (
    <figure className={styles.quote}>
      <blockquote className={styles.text}>{children}</blockquote>
      {attribution ? (
        <figcaption className={styles.attribution}>
          {attribution}
          {byline ? <span className={styles.byline}>{byline}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
