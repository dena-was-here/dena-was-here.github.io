/**
 * MobileNav: the menu button and menu used when the header is too narrow for the full nav.
 *
 * A11y notes:
 * - A labelled IconButton ("Menu") opens a Popover right under it (Dena, 2026-11-23: a
 *   normal menu, not a card mid-screen): focus moves in, Escape or a tap outside closes
 *   it, focus returns to the button.
 * - Inside is the same Nav (same label, same aria-current) as the full header, vertical.
 * - Picking a link closes the menu (the dialog resets when the path changes); the route
 *   change then moves focus to the new page's h1. Picking a link to a spot on the page
 *   (#contact) closes the menu first, then glides there once the page can scroll again.
 * - JS-only enhancement: SiteHeader renders it only after hydration, so without JS the
 *   full nav simply wraps and stays usable.
 */
import { useState, type MouseEvent, type ReactNode } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { useLocation } from 'react-router';
import { scrollToHash, whenScrollUnlocked } from '../../../lib/scrollToHash';
import { IconButton } from '../../ui/IconButton';
import { Nav, type NavItem } from '../../ui/Nav';
import { PopoverShell } from '../../ui/Popover';
import styles from './MobileNav.module.css';

export interface MobileNavProps {
  menuLabel: string;
  navLabel: string;
  items: NavItem[];
  /** Extra controls shown under the links, if any. */
  children?: ReactNode;
}

export function MobileNav({ menuLabel, navLabel, items, children }: MobileNavProps) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  // Navigating to another page closes the menu.
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setOpen(false);
  }
  // A link to a spot on this page: close the menu, then glide once scrolling is unlocked.
  const onClickCapture = (event: MouseEvent) => {
    const link = (event.target as Element).closest('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || !document.getElementById(hash.slice(1))) return;
    event.preventDefault();
    setOpen(false);
    whenScrollUnlocked(() => scrollToHash(hash));
  };
  return (
    <DialogTrigger isOpen={open} onOpenChange={setOpen}>
      <IconButton label={menuLabel} icon="menu" variant="ghost" />
      <PopoverShell label={menuLabel}>
        <div className={styles.body} onClickCapture={onClickCapture}>
          <Nav label={navLabel} items={items} orientation="vertical" />
          {children}
        </div>
      </PopoverShell>
    </DialogTrigger>
  );
}
