/**
 * RouteAnnouncer: what a full page load does for free, done for client-side navigation.
 *
 * A11y notes:
 * - When the path changes (not on first load, not for #hash jumps), focus moves to the new
 *   page's <h1> (or <main> if there isn't one), with preventScroll so it never fights
 *   scroll restoration on Back/Forward.
 * - The new document title is announced in a polite live region, once per navigation.
 * - Renders one visually hidden live region; mount it once, in the root layout.
 */
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';

/** The page's <main> (root.tsx), where the new page's h1 is. */
const MAIN_ID = 'main';

export function RouteAnnouncer() {
  const { pathname } = useLocation();
  const [message, setMessage] = useState('');
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return; // first load, or a #hash change
    previous.current = pathname;

    // Wait a frame so the new page and its <title> have rendered.
    const frame = requestAnimationFrame(() => {
      const main = document.getElementById(MAIN_ID);
      const target = main?.querySelector('h1') ?? main;
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      setMessage(document.title);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div className="visually-hidden" aria-live="polite" aria-atomic="true" data-route-announcer>
      {message}
    </div>
  );
}
