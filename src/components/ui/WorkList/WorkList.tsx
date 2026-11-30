/**
 * WorkList: the work index as a plain list of projects, one row each: a pixel tile in the
 * study's accent, the title and one-liner, tags, then when and what Dena did. Built for
 * work that lives inside products and doesn't come with glossy imagery.
 *
 * A11y notes:
 * - A real <ul> of <article>s in reading order. Each row has exactly one link (the title),
 *   whose hit area stretches over the row: one tab stop, one meaningful name.
 * - The pixel tile and the arrow are decoration (aria-hidden); nothing depends on them.
 * - Hover and keyboard focus get the same treatment (tint, growing tile), so nothing is
 *   pointer-only. Touch simply gets the plain row.
 * - Each row's accent is the study's contrast-checked accent; it tints, underlines and
 *   colours the arrow, never carries text on its own.
 * - Motion is CSS behind `prefers-reduced-motion: no-preference`. Under reduce the tile's
 *   extra pixels just appear, with no pop or twinkle.
 * - Stacks when narrow and sits in columns when roomy, from the list's own width.
 */
import type { CSSProperties } from 'react';
import { seedFromKey, tileCells } from '../../../lib/pixels';
import { Cluster } from '../../layout/Cluster';
import { Heading, type HeadingLevel } from '../Heading';
import { Icon } from '../Icon';
import { Link } from '../Link';
import { Tag } from '../Tag';
import { Text } from '../Text';
import styles from './WorkList.module.css';

export interface WorkListItem {
  key: string;
  href: string;
  title: string;
  summary: string;
  /** Already contrast-checked accent (from content data). */
  accent: string;
  tags?: string[];
  /** Short facts shown beside the summary, e.g. timeframe and role. */
  meta?: string[];
}

export interface WorkListProps {
  items: WorkListItem[];
  headingLevel?: HeadingLevel;
}

const COLS = 12;
const ROWS = 4;
const RESTING_COLS = 4;

function PixelTile({ seed }: { seed: number }) {
  return (
    <div className={styles.tile} aria-hidden="true" data-pixels="">
      {tileCells(seed, COLS, ROWS, RESTING_COLS).map((cell) => (
        <span
          key={`${cell.col}-${cell.row}`}
          className={styles.cell}
          data-shade={cell.shade || undefined}
          data-extra={cell.col >= RESTING_COLS ? '' : undefined}
          data-twinkle={cell.twinkle ? '' : undefined}
          style={
            {
              '--col': cell.col,
              '--grow': Math.max(0, cell.col - RESTING_COLS),
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function WorkList({ items, headingLevel = 2 }: WorkListProps) {
  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <li
          key={item.key}
          className={styles.item}
          data-accent=""
          style={{ '--color-accent': item.accent, '--index': index } as CSSProperties}
        >
          <article className={styles.row}>
            <PixelTile seed={seedFromKey(item.key)} />
            <div className={styles.body}>
              <Heading level={headingLevel} size="s">
                <Link href={item.href} appearance="quiet">
                  {item.title}
                </Link>
              </Heading>
              <Text>{item.summary}</Text>
              {item.tags?.length ? (
                <Cluster as="ul" space="2xs">
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </Cluster>
              ) : null}
            </div>
            {item.meta?.length ? (
              <ul className={styles.meta}>
                {item.meta.map((fact) => (
                  <li key={fact}>
                    <Text as="span" size="small" tone="muted">
                      {fact}
                    </Text>
                  </li>
                ))}
              </ul>
            ) : null}
            <span className={styles.arrow} aria-hidden="true">
              <Icon name="arrowRight" />
            </span>
          </article>
        </li>
      ))}
    </ul>
  );
}
