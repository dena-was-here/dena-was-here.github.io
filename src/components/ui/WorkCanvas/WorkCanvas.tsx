/**
 * WorkCanvas: the work as a playful, endless canvas of images you pan around (Möbius-style).
 * Drag it, or scroll in any direction. Images wrap around at the edges, so even a few case
 * studies fill the space, and new ones slot into the pattern with no layout work.
 * Hovering a tile zooms the image slightly, shows the study's title and summary, and turns
 * the cursor into a big arrow, and the giant title takes that study's colour.
 *
 * The canvas only appears for a mouse or trackpad (fine pointer, hover) with JavaScript, in
 * a roomy container, and when the visitor hasn't switched to the list. Everyone else (touch,
 * no JS, narrow screens, "List view" on) gets the same studies as a WorkWall.
 *
 * A11y notes:
 * - One h1 (the giant wordmark) and one named, tabbable link per study, in reading order,
 *   in both views. Repeat tiles are pointer shortcuts: aria-hidden and out of the tab order.
 * - Keyboard: Tab moves through the studies, and the canvas glides each focused tile to the
 *   centre (instantly with reduced motion). The focused tile shows its caption.
 * - Dragging is never required (WCAG 2.5.7): every study is reachable by Tab, by click
 *   without dragging, and in the "List view" switch, which reflows as a normal list.
 * - A press that moves less than a few pixels is a click; more is a drag, which never
 *   navigates.
 * - The wheel pans the canvas only while it fills the viewport, so the page above and the
 *   footer below are still reachable by scrolling.
 * - Reduced motion: no fling, no zoom, no glide. The canvas still pans directly with the
 *   pointer (that motion is the visitor's own).
 * - The big arrow cursor is decorative (aria-hidden); links keep their focus rings.
 */
import { type CSSProperties, useRef, useState } from 'react';
import { Heading, type HeadingLevel } from '../Heading';
import { Icon } from '../Icon';
import { Image } from '../Image';
import { Link } from '../Link';
import { Switch } from '../Switch';
import { Text } from '../Text';
import { type WallItem, WorkWall } from '../WorkWall';
import { slotsFor } from './layout';
import styles from './WorkCanvas.module.css';
import { usePan } from './usePan';

export interface WorkCanvasProps {
  title: string;
  intro?: string;
  /** Short instruction under the wordmark, e.g. "Scroll or drag". */
  hint: string;
  /** Label of the switch that turns the canvas into a plain list. */
  listLabel: string;
  items: WallItem[];
  /** 1 on the work page; lower only where another h1 exists (e.g. /kit). */
  headingLevel?: HeadingLevel;
}

export function WorkCanvas({
  title,
  intro,
  hint,
  listLabel,
  items,
  headingLevel = 1,
}: WorkCanvasProps) {
  const [listView, setListView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  usePan(stageRef, rootRef);

  const { k, slots } = slotsFor(items.length);

  return (
    <div className={styles.root}>
      {/* data-allow-clip: the canvas clips its edges on purpose (tiles wrap around). */}
      <div
        ref={rootRef}
        className={styles.inner}
        data-view={listView ? 'list' : 'canvas'}
        data-allow-clip=""
      >
        {/* data-keep-clear: the tiles start where they don't cover these (see usePan). */}
        <div className={styles.head} data-keep-clear="">
          <Heading level={headingLevel} size="wordmark">
            {title}
          </Heading>
          {intro ? <Text size="lead">{intro}</Text> : null}
          <p className={styles.hint}>{hint}</p>
        </div>

        {/* The stage is the drag surface; the links inside stay the interactive elements. */}
        <div ref={stageRef} className={styles.stage}>
          <ul className={styles.tiles} style={{ '--k': k } as CSSProperties}>
            {slots.map((slot, index) => {
              const item = items[index % items.length];
              if (!item) return null;
              const reachable = index < items.length && item.primary;
              const summaryId = reachable ? `canvas-${item.key}-summary` : undefined;
              return (
                <li
                  key={`${item.key}-${index}`}
                  className={styles.tile}
                  style={
                    {
                      '--u': slot.u,
                      '--v': slot.v,
                      '--w': slot.w,
                      '--color-accent': item.accent,
                    } as CSSProperties
                  }
                  data-accent=""
                  aria-hidden={reachable ? undefined : true}
                >
                  <Link
                    href={item.href}
                    appearance="block"
                    hiddenFromAT={!reachable}
                    describedBy={summaryId}
                  >
                    <Image src={item.image} alt="" sizes="(hover: hover) 30vw, 50vw" />
                    <span className={styles.overlay}>
                      <span className={styles.title}>{item.title}</span>
                      {item.summary ? (
                        <span id={summaryId} className={styles.summary}>
                          {item.summary}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className={styles.cursor} aria-hidden="true">
            <Icon name="arrowRight" />
          </span>
        </div>

        <div className={styles.list}>
          <WorkWall items={items} />
        </div>

        <div className={styles.controls} data-keep-clear="">
          <Switch isSelected={listView} onChange={setListView}>
            {listLabel}
          </Switch>
        </div>
      </div>
    </div>
  );
}
