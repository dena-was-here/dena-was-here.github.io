import { flushSync } from 'react-dom';

/**
 * Makes a React state change as a View Transition: the browser snapshots the page, applies
 * the change, then animates every element with a view-transition-name from where it was to
 * where it ends up (the timing lives in base.css). This is how the CV's role switch and
 * expertise list move, without an animation library.
 *
 * Browsers without View Transitions (and the tests, in jsdom) just make the change.
 */
export function withViewTransition(update: () => void): void {
  if (typeof document === 'undefined' || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }
  document.startViewTransition(() => {
    flushSync(update);
  });
}

/**
 * A view-transition-name that's unique on the page: names have to be CSS identifiers, and
 * React's useId() values aren't, so everything else is stripped out.
 */
export function transitionName(...parts: string[]): string {
  return parts.join('-').replaceAll(/[^a-zA-Z0-9_-]/g, '');
}
