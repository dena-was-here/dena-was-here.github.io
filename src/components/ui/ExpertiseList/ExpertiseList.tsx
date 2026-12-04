/**
 * ExpertiseList: areas of expertise (a heading and a short description each) in a grid.
 * Items can be reordered and reworded (the CV's role focus); they slide to their new places
 * and changed wording cross-fades. Extra items can sit behind a "Show more" button.
 *
 * A11y notes:
 * - A real list, one <li> per item, each named by its own heading at `headingLevel`.
 * - "Show more" is a real button with aria-expanded, pointing (aria-controls) at the extra
 *   list, which is its own list named by `moreListLabel`. Nothing is hidden by CSS alone.
 * - Reading order is the visual order, before and after a reorder.
 * - With `anchorPrefix`, each item has an id (`<prefix><item id>`) so other pages can link
 *   straight to it (the home page's expertise chips). scroll-margin keeps it clear of the top.
 * - Movement is a View Transition (lib/viewTransition.ts) with the standard spring. Under
 *   reduced motion items change place at once; only the gentle cross-fade remains.
 */
import { useId, useState, type CSSProperties } from 'react';
import { transitionName, withViewTransition } from '../../../lib/viewTransition';
import { Button } from '../Button';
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
  /** Extra items, shown under the list after "Show more". */
  more?: readonly ExpertiseListItem[];
  headingLevel: HeadingLevel;
  showMoreLabel: (count: number) => string;
  showFewerLabel: string;
  /** Accessible name for the list of extra items. */
  moreListLabel: string;
  /** Gives each item an id, prefix + item id, for links from elsewhere. */
  anchorPrefix?: string;
}

/** Each item and the button get a page-unique view-transition-name, so they slide. */
const named = (name: string) => ({ '--transition-name': name }) as CSSProperties;

interface ItemProps {
  item: ExpertiseListItem;
  headingLevel: HeadingLevel;
  name: string;
  anchorPrefix?: string;
}

function Item({ item, headingLevel, name, anchorPrefix }: ItemProps) {
  return (
    <li
      id={anchorPrefix ? `${anchorPrefix}${item.id}` : undefined}
      className={styles.item}
      style={named(name)}
    >
      <Heading level={headingLevel} size="s">
        {item.name}
      </Heading>
      <Text size="small">{item.description}</Text>
    </li>
  );
}

export function ExpertiseList({
  items,
  more = [],
  headingLevel,
  showMoreLabel,
  showFewerLabel,
  moreListLabel,
  anchorPrefix,
}: ExpertiseListProps) {
  const listId = useId();
  const moreId = useId();
  const moreKey = more.map((item) => item.id).join(' ');
  const [expanded, setExpanded] = useState(false);
  const [seenMoreKey, setSeenMoreKey] = useState(moreKey);
  // A different set of extras (e.g. a new focus) starts collapsed again.
  if (moreKey !== seenMoreKey) {
    setSeenMoreKey(moreKey);
    setExpanded(false);
  }
  const itemName = (item: ExpertiseListItem) => transitionName('expertise', listId, item.id);

  return (
    <div className={styles.wrap}>
      <ul className={styles.grid}>
        {items.map((item) => (
          <Item
            key={item.id}
            item={item}
            headingLevel={headingLevel}
            name={itemName(item)}
            anchorPrefix={anchorPrefix}
          />
        ))}
      </ul>
      {more.length > 0 ? (
        <div className={styles.more} style={named(transitionName('expertise', listId, 'more'))}>
          <Button
            variant="ghost"
            aria-expanded={expanded}
            aria-controls={expanded ? moreId : undefined}
            onPress={() => withViewTransition(() => setExpanded((open) => !open))}
          >
            {expanded ? showFewerLabel : showMoreLabel(more.length)}
          </Button>
        </div>
      ) : null}
      {more.length > 0 && expanded ? (
        <ul id={moreId} aria-label={moreListLabel} className={styles.grid}>
          {more.map((item) => (
            <Item
              key={item.id}
              item={item}
              headingLevel={headingLevel}
              name={itemName(item)}
              anchorPrefix={anchorPrefix}
            />
          ))}
        </ul>
      ) : null}
    </div>
  );
}
