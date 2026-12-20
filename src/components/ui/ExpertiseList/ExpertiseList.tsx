/**
 * ExpertiseList: areas of expertise (a heading and a short description each) in a grid.
 * Items can be reordered and reworded (the CV's role focus); they slide to their new places
 * and changed wording cross-fades.
 *
 * A11y notes:
 * - A real list, one <li> per item, each named by its own heading at `headingLevel`.
 * - Reading order is the visual order, before and after a reorder.
 * - With `anchorPrefix`, each item has an id (`<prefix><item id>`) so other pages can link
 *   straight to it (the home page's expertise chips). scroll-margin keeps it clear of the top.
 * - Movement is a View Transition (lib/viewTransition.ts) with the standard spring. Under
 *   reduced motion items change place at once; only the gentle cross-fade remains.
 * - Not interactive: nothing to focus inside it.
 */
import { useId, type CSSProperties } from 'react';
import { transitionName } from '../../../lib/viewTransition';
import { Heading, type HeadingLevel } from '../Heading';
import { Text } from '../Text';
import styles from './ExpertiseList.module.css';

export interface ExpertiseListItem {
  id: string;
  name: string;
  description: string;
}

export interface ExpertiseListProps {
  items: readonly ExpertiseListItem[];
  headingLevel: HeadingLevel;
  /** Gives each item an id, prefix + item id, for links from elsewhere. */
  anchorPrefix?: string;
}

/** Each item gets a page-unique view-transition-name, so it slides. */
const named = (name: string) => ({ '--transition-name': name }) as CSSProperties;

export function ExpertiseList({ items, headingLevel, anchorPrefix }: ExpertiseListProps) {
  const listId = useId();
  return (
    <ul className={styles.grid}>
      {items.map((item) => (
        <li
          key={item.id}
          id={anchorPrefix ? `${anchorPrefix}${item.id}` : undefined}
          className={styles.item}
          style={named(transitionName('expertise', listId, item.id))}
        >
          <Heading level={headingLevel} size="s">
            {item.name}
          </Heading>
          <Text size="small">{item.description}</Text>
        </li>
      ))}
    </ul>
  );
}
