/**
 * Accordion: a group of Disclosures (FAQs, CV detail).
 *
 * A11y notes:
 * - React Aria DisclosureGroup: each header is a heading containing a button, per the
 *   ARIA accordion pattern. `headingLevel` must fit the page outline.
 * - One open at a time by default; `allowsMultipleExpanded` lets people open several.
 */
import type { ReactNode } from 'react';
import { DisclosureGroup } from 'react-aria-components';
import { Disclosure } from '../Disclosure';
import type { HeadingLevel } from '../Heading';
import styles from './Accordion.module.css';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  headingLevel: HeadingLevel;
  allowsMultipleExpanded?: boolean;
  defaultExpandedKeys?: string[];
}

export function Accordion({
  items,
  headingLevel,
  allowsMultipleExpanded = false,
  defaultExpandedKeys,
}: AccordionProps) {
  return (
    <DisclosureGroup
      className={styles.accordion}
      allowsMultipleExpanded={allowsMultipleExpanded}
      defaultExpandedKeys={defaultExpandedKeys}
    >
      {items.map((item) => (
        <Disclosure key={item.id} id={item.id} title={item.title} headingLevel={headingLevel}>
          {item.content}
        </Disclosure>
      ))}
    </DisclosureGroup>
  );
}
