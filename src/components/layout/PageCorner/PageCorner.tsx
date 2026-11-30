/**
 * PageCorner: puts decoration (a PixelCluster) hard in the top-right corner of the page,
 * on the very top edge, over the empty end of the header (Dena, 2026-11-20). It scrolls
 * away with the page.
 *
 * With `playLabel`, the pixels are also an easter egg (Dena, 2026-11-24): click them and
 * they play Conway's Game of Life for about six seconds, wind down, then dissolve while
 * the corner fades back in. The hover paint and twinkle are untouched.
 *
 * A11y notes:
 * - The pixels are aria-hidden: decoration only, never content.
 * - Keyboard and screen reader users get a real button, named by `playLabel`, which stays
 *   out of sight until it has focus. It only appears once the page's script has loaded
 *   (without it, it couldn't do anything). Put PageCorner at the end of a route so the
 *   button comes after the page's content in the tab order: its position on screen
 *   doesn't depend on where it sits in the markup.
 * - Reduced motion: no Game of Life, just a soft dim and back. Nothing moves.
 * - It ends by itself (WCAG 2.2.2); it never blocks clicks, and changing page stops it.
 * - High contrast mode hides the pixels (PixelCluster), so the button goes too.
 * - Positioned against the page (no positioned ancestor), so put it straight in a route or
 *   in a case study article, not inside a positioned component.
 * - Takes at most 40% of the page width, so on a phone it stays clear of the name and menu
 *   button on the left. It never covers a control: the header's links all sit on the left.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useHydrated } from '../../../hooks/useHydrated';
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion';
import { cx } from '../../../lib/cx';
import { Button } from '../../ui/Button';
import styles from './PageCorner.module.css';
import { playLife } from './playLife';

export interface PageCornerProps {
  children: ReactNode;
  /** Names the Game of Life button, e.g. "Play with the pixels". Leave out for plain art. */
  playLabel?: string;
}

type State = 'rest' | 'playing' | 'calm';

/** The reduced-motion dim, in ms: matches --duration-calm in tokens.css. */
const CALM_MS = 1000;

export function PageCorner({ children, playLabel }: PageCornerProps) {
  const hydrated = useHydrated();
  const reduceMotion = usePrefersReducedMotion();
  const corner = useRef<HTMLDivElement>(null);
  const stop = useRef<() => void>(() => undefined);
  const [state, setState] = useState<State>('rest');

  // Changing page mid-play stops it and tidies up the canvas.
  useEffect(() => () => stop.current(), []);

  useEffect(() => {
    if (state !== 'calm') return undefined;
    const timer = window.setTimeout(() => {
      setState('rest');
    }, CALM_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [state]);

  const play = () => {
    if (!playLabel || state !== 'rest' || !corner.current) return;
    const cluster = corner.current.querySelector<HTMLElement>('[data-pixels]');
    if (!cluster) return;
    if (reduceMotion) {
      setState('calm');
      return;
    }
    stop.current = playLife({
      corner: corner.current,
      cluster,
      canvasClassName: styles.lifeCanvas ?? '',
      onStart: () => {
        setState('playing');
      },
      onEnd: () => {
        setState('rest');
      },
    });
  };

  return (
    <div
      ref={corner}
      className={styles.corner}
      data-page-corner=""
      data-state={state === 'rest' ? undefined : state}
    >
      <div
        className={cx(styles.art, playLabel && styles.playable)}
        aria-hidden="true"
        onClick={play}
      >
        {children}
      </div>
      {playLabel && hydrated ? (
        <span className={cx('visually-hidden', styles.playButton)}>
          <Button variant="ghost" onPress={play}>
            {playLabel}
          </Button>
        </span>
      ) : null}
    </div>
  );
}
