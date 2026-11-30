/**
 * SiteHeader: the site name and the main navigation. No bar, no chrome: bare bold text.
 *
 * Name and navigation sit together on the left; the top-right corner belongs to the pixels.
 * On phones the menu button comes first, left of the name.
 *
 * A11y notes:
 * - A top-level <header> (banner landmark) containing <nav aria-label="Main">.
 * - The site name is a plain signature, not a link (Dena, 2026-12-01): "Work" in the Main nav
 *   is the way home, so there's no second home link and no link to the page you're on.
 *   The PixelMark logo before it is decorative (aria-hidden).
 * - Liquid, no breakpoints: the nav wraps. Once the menu has loaded, a container query swaps
 *   the inline nav for MobileNav when the header itself is too narrow. Before that, and
 *   without JS, the wrapping nav stays, so there's never a moment with no navigation.
 * - The menu loads lazily after hydration (it needs JS anyway), which keeps React Aria's
 *   dialog out of every page's first bundle.
 * - The hidden version uses display: none, so there's only ever one Main nav available.
 */
import { lazy, Suspense } from 'react';
import { useHydrated } from '../../../hooks/useHydrated';
import { Nav, type NavItem } from '../../ui/Nav';
import { PixelMark } from '../../ui/PixelMark';
import { Container } from '../Container';
import styles from './SiteHeader.module.css';

// JS-only extra, loaded after hydration so it stays out of every page's first bundle.
const MobileNav = lazy(() => import('../MobileNav').then((m) => ({ default: m.MobileNav })));

export interface SiteHeaderProps {
  siteName: string;
  navLabel: string;
  navItems: NavItem[];
  menuLabel: string;
}

export function SiteHeader({ siteName, navLabel, navItems, menuLabel }: SiteHeaderProps) {
  const enhanced = useHydrated();
  return (
    <header className={styles.header} data-enhanced={enhanced ? '' : undefined}>
      <Container width="wide">
        <div className={styles.bar}>
          {/* On phones the menu sits left of the name (Dena, 2026-12-01). First in the source
              too, so reading and focus order match what's on screen. */}
          {enhanced ? (
            <Suspense fallback={null}>
              <div className={styles.menu}>
                <MobileNav menuLabel={menuLabel} navLabel={navLabel} items={navItems} />
              </div>
            </Suspense>
          ) : null}
          <span className={styles.brand}>
            <PixelMark />
            {siteName}
          </span>
          <div className={styles.inlineNav}>
            <Nav label={navLabel} items={navItems} />
          </div>
        </div>
      </Container>
    </header>
  );
}
