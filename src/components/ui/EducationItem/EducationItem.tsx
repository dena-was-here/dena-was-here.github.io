/**
 * EducationItem: one qualification on the CV.
 *
 * A11y notes:
 * - The qualification is a heading at `headingLevel`; institution and year follow as text.
 * - Year is a <time> element when given.
 * - Use inside a plain List (or Stack as="ul") when there are several.
 */
import type { ReactNode } from 'react';
import { Heading, type HeadingLevel } from '../Heading';
import { MonoLabel } from '../MonoLabel';
import styles from './EducationItem.module.css';

export interface EducationItemProps {
  qualification: string;
  institution?: string;
  /** Four-digit year, or a range like "2001-2002". */
  year?: string;
  headingLevel?: HeadingLevel;
  children?: ReactNode;
}

export function EducationItem({
  qualification,
  institution,
  year,
  headingLevel = 3,
  children,
}: EducationItemProps) {
  return (
    <div className={styles.item}>
      <Heading level={headingLevel} size="xs">
        {qualification}
      </Heading>
      {institution || year ? (
        <p className={styles.meta}>
          {institution}
          {institution && year ? ', ' : null}
          {year ? (
            <MonoLabel>
              {year.split('-').map((part, index) => (
                <span key={part}>
                  {index > 0 ? '–' : null}
                  <time dateTime={part}>{part}</time>
                </span>
              ))}
            </MonoLabel>
          ) : null}
        </p>
      ) : null}
      {children}
    </div>
  );
}
