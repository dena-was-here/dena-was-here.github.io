/**
 * CaseStudySection: one chapter of a case study (Context, What I did, Key decisions...).
 *
 * A11y notes:
 * - A named region (Section) with an h2 by default, so the case study outline reads:
 *   h1 title > h2 chapters > h3 steps/decisions.
 * - Body copy sits in Prose so the measure stays readable.
 */
import type { ReactNode } from 'react';
import { Prose } from '../../layout/Prose';
import { Section } from '../../layout/Section';
import type { HeadingLevel } from '../Heading';
import styles from './CaseStudySection.module.css';

export interface CaseStudySectionProps {
  title: string;
  eyebrow?: string;
  headingLevel?: HeadingLevel;
  children: ReactNode;
}

export function CaseStudySection({
  title,
  eyebrow,
  headingLevel = 2,
  children,
}: CaseStudySectionProps) {
  return (
    <Section
      title={title}
      eyebrow={eyebrow}
      headingLevel={headingLevel}
      // Size m, a step below the site's usual section size, so the five or six sections of a
      // case study don't read as a run of giant headings (Dena, 2026-11-22).
      headingSize="m"
      spacing="compact"
    >
      {/* A container the full width of the section, so wide figures know how far they
          can reach (Figure's bleed measures against it). */}
      <div className={styles.column}>
        <Prose>{children}</Prose>
      </div>
    </Section>
  );
}
