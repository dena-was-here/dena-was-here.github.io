/**
 * NextCaseStudy: the way out of a case study, into the next one.
 *
 * A11y notes:
 * - A <nav aria-label="Next case study"> landmark with one link, named by the next title.
 * - The whole block is the link's hit area (one tab stop), with a visible focus ring.
 * - The next case study's accent colour tints the block (already contrast-checked).
 */
import type { CSSProperties } from 'react';
import { Eyebrow } from '../Eyebrow';
import { Link } from '../Link';
import styles from './NextCaseStudy.module.css';

export interface NextCaseStudyProps {
  title: string;
  href: string;
  accent?: string;
}

export function NextCaseStudy({ title, href, accent }: NextCaseStudyProps) {
  const style = accent ? ({ '--color-accent': accent } as CSSProperties) : undefined;
  return (
    <nav
      aria-label="Next case study"
      className={styles.next}
      style={style}
      data-accent={accent ? '' : undefined}
    >
      <Eyebrow>Next case study</Eyebrow>
      <p className={styles.title}>
        <Link href={href} withArrow>
          {title}
        </Link>
      </p>
    </nav>
  );
}
