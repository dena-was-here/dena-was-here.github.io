/**
 * Popover: a small panel that opens beside the button that opened it, like a menu.
 *
 * A11y notes:
 * - React Aria Popover + Dialog: focus moves into the panel, Tab stays inside it, Escape or
 *   a click outside closes it, and focus returns to the button. Hidden dismiss buttons at
 *   either end let screen reader users close it without a keyboard.
 * - The panel is a dialog named by `label` (no visible title: the button says what it is).
 * - Anchored to its button, so it opens where the person was looking, not mid-screen.
 * - Opens with a short fade and drop; under reduced motion, a fade only.
 */
import type { ReactNode } from 'react';
import { Dialog as AriaDialog, Popover as AriaPopover } from 'react-aria-components';
import styles from './Popover.module.css';

export interface PopoverShellProps {
  /** Names the panel for screen readers, e.g. "Menu". */
  label: string;
  children: ReactNode;
}

/** The panel. Put it in a React Aria DialogTrigger after the button that opens it (see MobileNav). */
export function PopoverShell({ label, children }: PopoverShellProps) {
  return (
    <AriaPopover placement="bottom start" offset={8} className={styles.popover}>
      <AriaDialog aria-label={label} className={styles.dialog}>
        {children}
      </AriaDialog>
    </AriaPopover>
  );
}
