/**
 * Link: navigates. Internal paths use client-side routing; full URLs are external.
 *
 * A11y notes:
 * - External links open in a new tab, show an arrow icon, and say "(opens in a new tab)"
 *   in visually hidden text, so nobody is surprised. They get rel="noopener noreferrer".
 * - `appearance="button"`/`"button-secondary"` only changes looks: it's still a link and
 *   still navigates. Use Button for actions.
 * - Standalone, quiet and button appearances are 44px targets. For links inside a
 *   sentence, use TextLink.
 * - `quiet` (e.g. the site name in the header) is text-coloured and underlines on hover and
 *   focus; it relies on its position and the focus ring, so use it sparingly.
 * - mailto: and tel: links stay in the same tab and get no external treatment.
 * - `block` wraps an image (and caption) as one link.
 * - `chip` is a tinted tile with a trailing arrow (the home page's expertise), still a 44px
 *   target. The arrow is decorative and always shown: chips go somewhere, Tags don't.
 * - `current` marks the page you're on (aria-current="page"), e.g. the site name on the home page.
 *   A current quiet link keeps its accent underline, so it's shown by more than position.
 * - `hiddenFromAT` is for a duplicate of a link that's already on the page (e.g. extra
 *   images of the same project): clickable, but out of the tab order and hidden from
 *   assistive tech, so keyboard and screen reader users meet each destination once.
 */
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';
import { cx } from '../../../lib/cx';
import { buttonClassName } from '../Button/buttonClassName';
import { Icon } from '../Icon';
import styles from './Link.module.css';

export type LinkAppearance =
  'standalone' | 'quiet' | 'inline' | 'block' | 'button' | 'button-secondary' | 'chip';

export interface LinkProps {
  href: string;
  appearance?: LinkAppearance;
  /** Show a trailing arrow (e.g. "View case study ->"). */
  withArrow?: boolean;
  /** Show a leading back arrow (e.g. "<- Previous case study"). */
  withBackArrow?: boolean;
  /** Duplicate link: mouse/touch only, skipped by keyboard and assistive tech. */
  hiddenFromAT?: boolean;
  /** id of an element that describes the link (read after its name). */
  describedBy?: string;
  /** This link is the page you're on. */
  current?: boolean;
  children: ReactNode;
}

const isExternal = (href: string) => /^https?:\/\//.test(href);
const isProtocol = (href: string) => /^(mailto|tel):/.test(href);

function classFor(appearance: LinkAppearance): string {
  if (appearance === 'button') return buttonClassName('primary');
  if (appearance === 'button-secondary') return buttonClassName('secondary');
  if (appearance === 'quiet') return cx(styles.link, styles.standalone, styles.quiet);
  return cx(styles.link, styles[appearance]);
}

export function Link({
  href,
  appearance = 'standalone',
  withArrow = false,
  withBackArrow = false,
  hiddenFromAT = false,
  describedBy,
  current = false,
  children,
}: LinkProps) {
  const className = classFor(appearance);
  const hidden = hiddenFromAT ? ({ tabIndex: -1, 'aria-hidden': true } as const) : {};
  const targetExempt = appearance === 'inline' ? 'inline' : undefined;
  const arrow = withArrow || appearance === 'chip' ? <Icon name="arrowRight" /> : null;
  const backArrow = withBackArrow ? <Icon name="arrowLeft" /> : null;

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        data-target-exempt={targetExempt}
      >
        {children} <Icon name="external" />
        <span className="visually-hidden">(opens in a new tab)</span>
      </a>
    );
  }

  if (isProtocol(href)) {
    return (
      <a href={href} className={className} data-target-exempt={targetExempt}>
        {children}
        {arrow}
      </a>
    );
  }

  return (
    <RouterLink
      to={href}
      className={className}
      data-target-exempt={targetExempt}
      aria-describedby={describedBy}
      aria-current={current ? 'page' : undefined}
      {...hidden}
    >
      {backArrow}
      {children}
      {arrow}
    </RouterLink>
  );
}
