/**
 * Glide to a spot on the same page (e.g. #contact) instead of jumping there.
 *
 * - Smooth unless the visitor prefers reduced motion; then it jumps, as the browser would.
 * - The sticky header is allowed for by html's scroll-padding.
 * - Focus moves to the target (made focusable with tabindex="-1" if it isn't), so Tab
 *   carries on from there, as it does after a native jump.
 * - The address gets the #, without a new history entry and without the router stepping in
 *   (it would jump instantly).
 *
 * Returns false if there's no such spot, so the caller can let the browser handle the link.
 */
export function scrollToHash(hash: string): boolean {
  const target = document.getElementById(decodeURIComponent(hash.replace(/^#/, '')));
  if (!target) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (window.location.hash !== hash) {
    window.history.replaceState(window.history.state, '', hash);
  }
  return true;
}

/** Runs `then` once nothing is locking the page's scroll (e.g. a closing modal menu). */
export function whenScrollUnlocked(then: () => void, giveUpAfterMs = 1000): void {
  const started = performance.now();
  const check = () => {
    const locked = getComputedStyle(document.documentElement).overflow === 'hidden';
    if (!locked || performance.now() - started > giveUpAfterMs) then();
    else requestAnimationFrame(check);
  };
  requestAnimationFrame(check);
}
