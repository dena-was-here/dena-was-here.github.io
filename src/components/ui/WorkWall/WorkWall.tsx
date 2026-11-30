/**
 * WorkWall: case study images scattered on the white wall, Möbius-style.
 *
 * Placement is automatic: a repeating seven-tile pattern of sizes and offsets on a 12-column
 * grid, chosen by each tile's position. Adding a case study (and its gallery images) just
 * extends the wall; nothing is arranged by hand. When the wall is narrow it becomes one
 * column with tiles nudged alternately left and right.
 *
 * A11y notes:
 * - A real list of links in reading order; the scatter is purely visual and never reorders.
 * - Each study is reachable and announced ONCE: its first tile is a link named by its
 *   caption (the title). Extra tiles of the same study are pointer shortcuts to the same
 *   page: hidden from assistive tech and out of the tab order, so the list reads
 *   "3 items" for 3 studies, not 9 duplicate links.
 * - Images are decorative here (alt=""): the title names the link; case study pages give
 *   images real alt text.
 */
import type { CSSProperties } from 'react';
import type { Picture } from '../../../lib/images';
import { Image } from '../Image';
import { Link } from '../Link';
import styles from './WorkWall.module.css';

export interface WallItem {
  key: string;
  href: string;
  title: string;
  /** One line about the study (WorkCanvas shows it on hover; the wall doesn't use it). */
  summary?: string;
  image: Picture;
  /** Contrast-checked accent of the study this tile belongs to. */
  accent: string;
  /** The first tile of each study: named, and reachable by keyboard. */
  primary: boolean;
}

export interface WorkWallProps {
  items: WallItem[];
  /** Load the first image eagerly at high priority: set it where the wall is above the fold
   * (home), since that image is the page's largest paint. */
  priorityFirst?: boolean;
}

export function WorkWall({ items, priorityFirst = false }: WorkWallProps) {
  return (
    <div className={styles.frame}>
      <ul className={styles.wall}>
        {items.map((item, index) => (
          <li
            key={item.key}
            className={styles.item}
            style={{ '--color-accent': item.accent } as CSSProperties}
            data-accent=""
            aria-hidden={item.primary ? undefined : true}
          >
            <Link href={item.href} appearance="block" hiddenFromAT={!item.primary}>
              <Image
                src={item.image}
                alt=""
                sizes="(min-width: 50rem) 45vw, 90vw"
                priority={priorityFirst && index === 0}
              />
              {item.primary ? <span className={styles.caption}>{item.title}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
