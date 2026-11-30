/**
 * ProcessStep (and ProcessSteps): the numbered steps of "What I did".
 *
 * A11y notes:
 * - ProcessSteps is an <ol>; each ProcessStep is an <li>, so the count and order are
 *   announced. Step numbers come from the list itself (a CSS counter), not typed text.
 * - Each step title is an h3, under the section's h2.
 * - In step 5 these get a "come into focus" reveal, built on Reveal and reduced-motion safe.
 */
import type { ReactNode } from 'react';
import { Heading } from '../Heading';
import styles from './ProcessStep.module.css';

export interface ProcessStepsProps {
  children: ReactNode;
}

export function ProcessSteps({ children }: ProcessStepsProps) {
  return <ol className={styles.steps}>{children}</ol>;
}

export interface ProcessStepProps {
  title: string;
  children: ReactNode;
}

export function ProcessStep({ title, children }: ProcessStepProps) {
  return (
    <li className={styles.step}>
      <Heading level={3} size="xs">
        {title}
      </Heading>
      <div className={styles.body}>{children}</div>
    </li>
  );
}
