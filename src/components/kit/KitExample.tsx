/**
 * KitExample: one labelled section of the /kit page. Plumbing, not a kit component.
 * A11y: a <section> named by its h2, so each component is a navigable region.
 */
import type { ReactNode } from 'react';
import { Heading } from '../ui/Heading';
import styles from './KitExample.module.css';

export interface KitExampleProps {
  name: string;
  description: string;
  children: ReactNode;
}

export function KitExample({ name, description, children }: KitExampleProps) {
  const id = `kit-${name.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`;
  return (
    <section className={styles.example} aria-labelledby={id} data-kit-example={name}>
      <Heading level={2} size="m" id={id}>
        {name}
      </Heading>
      <p className={styles.description}>{description}</p>
      <div className={styles.canvas}>{children}</div>
    </section>
  );
}
