/**
 * Disclosure: show/hide one panel of content.
 *
 * A11y notes:
 * - React Aria Disclosure: a real <button> with aria-expanded and aria-controls.
 * - Pass `headingLevel` when the trigger titles a section of the page (then the button sits
 *   inside a heading, per the ARIA pattern). Leave it out for small inline toggles,
 *   so they don't add to the outline.
 * - Collapsed content uses hidden="until-found" where supported, so find-in-page still
 *   reaches it.
 * - The chevron rotates (transform only) and doesn't move under reduced motion.
 */
import type { ReactNode } from 'react';
import {
  Button as AriaButton,
  Disclosure as AriaDisclosure,
  DisclosurePanel,
  Heading as AriaHeading,
} from 'react-aria-components';
import type { HeadingLevel } from '../Heading';
import { Icon } from '../Icon';
import styles from './Disclosure.module.css';

export interface DisclosureProps {
  title: ReactNode;
  headingLevel?: HeadingLevel;
  /** Used by Accordion to identify the item. */
  id?: string;
  children: ReactNode;
}

export function Disclosure({ title, headingLevel, id, children }: DisclosureProps) {
  const trigger = (
    <AriaButton slot="trigger" className={styles.trigger}>
      <span>{title}</span>
      <Icon name="chevronDown" />
    </AriaButton>
  );
  return (
    <AriaDisclosure id={id} className={styles.disclosure}>
      {headingLevel ? (
        <AriaHeading level={headingLevel} className={styles.heading}>
          {trigger}
        </AriaHeading>
      ) : (
        trigger
      )}
      <DisclosurePanel>
        <div className={styles.panelInner}>{children}</div>
      </DisclosurePanel>
    </AriaDisclosure>
  );
}
