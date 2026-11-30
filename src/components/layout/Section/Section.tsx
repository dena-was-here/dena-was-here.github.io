/**
 * Section: a titled region of a page, with fluid vertical padding.
 *
 * A11y notes:
 * - Renders <section aria-labelledby> pointing at its own heading, so it's a named
 *   region landmark. Always give it a title; untitled sections are just divs.
 * - `headingLevel` comes from the page outline (usually 2). `headingSize` is looks only.
 */
import { useId, type ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading, type HeadingLevel, type HeadingSize } from '../../ui/Heading';
import styles from './Section.module.css';

export interface SectionProps {
  title: ReactNode;
  headingLevel?: HeadingLevel;
  headingSize?: HeadingSize;
  /** Small label above the title. */
  eyebrow?: ReactNode;
  spacing?: 'none' | 'compact' | 'roomy';
  id?: string;
  children: ReactNode;
}

export function Section({
  title,
  headingLevel = 2,
  headingSize,
  eyebrow,
  spacing = 'roomy',
  id,
  children,
}: SectionProps) {
  const headingId = useId();
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx(styles.section, styles[`spacing-${spacing}`])}
    >
      <div className={styles.header}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Heading level={headingLevel} size={headingSize} id={headingId}>
          {title}
        </Heading>
      </div>
      {children}
    </section>
  );
}
