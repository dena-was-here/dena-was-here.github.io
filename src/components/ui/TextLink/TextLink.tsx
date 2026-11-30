/**
 * TextLink: a link inside a sentence. Same behaviour as Link (internal routing, external
 * new-tab warning), styled to sit inline with body text.
 *
 * A11y notes:
 * - Inline links are exempt from the 44px target size (WCAG 2.5.8 inline exception), so
 *   it's marked data-target-exempt="inline" for the e2e target check.
 * - Underlined always, so it's never colour alone that marks a link.
 */
import type { ReactNode } from 'react';
import { Link } from '../Link';

export interface TextLinkProps {
  href: string;
  children: ReactNode;
}

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link href={href} appearance="inline">
      {children}
    </Link>
  );
}
