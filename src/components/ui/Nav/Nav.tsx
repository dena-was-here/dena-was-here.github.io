/**
 * Nav: a labelled list of navigation links with the current page marked.
 *
 * A11y notes:
 * - <nav aria-label> so each navigation landmark is distinguishable ("Main", "Footer").
 * - The current link gets aria-current="page"; the indicator is styled from that attribute,
 *   so what's announced and what's shown always agree. A link is current on its own page
 *   and on anything under it (or under one of its `also` paths, e.g. Work for /work/...).
 * - The current link is shown by an underline bar AND weight, not colour alone.
 * - Links to a spot on the page (href="#contact") are plain anchors, so they work without
 *   JS. With JS they glide there (scrollToHash: smooth unless reduced motion) and move focus
 *   to the spot, so Tab carries on from there. They're never marked current.
 * - Every link is a 44px target. Lists inside <nav> keep list semantics in Safari, so no
 *   role="list" is needed here.
 */
import { Link, useLocation } from 'react-router';
import { cx } from '../../../lib/cx';
import { scrollToHash } from '../../../lib/scrollToHash';
import styles from './Nav.module.css';

export interface NavItem {
  href: string;
  label: string;
  /** Other paths this item is current for, with everything under them. */
  also?: readonly string[];
}

const within = (pathname: string, base: string) =>
  base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(`${base}/`);

/** Is this item the current page (or the section the current page is in)? */
function isCurrent(item: NavItem, pathname: string): boolean {
  return [item.href, ...(item.also ?? [])].some((base) => within(pathname, base));
}

export interface NavProps {
  label: string;
  items: NavItem[];
  orientation?: 'horizontal' | 'vertical';
}

export function Nav({ label, items, orientation = 'horizontal' }: NavProps) {
  const { pathname } = useLocation();
  return (
    <nav aria-label={label}>
      <ul className={cx(styles.list, styles[orientation])}>
        {items.map((item) => (
          <li key={item.href}>
            {item.href.startsWith('#') ? (
              <a
                href={item.href}
                className={styles.link}
                onClick={(event) => {
                  // Leave new-tab clicks and anything a parent has handled to the browser.
                  if (event.defaultPrevented || event.button !== 0) return;
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  if (scrollToHash(item.href)) event.preventDefault();
                }}
              >
                {item.label}
              </a>
            ) : (
              <Link
                to={item.href}
                className={styles.link}
                aria-current={isCurrent(item, pathname) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
