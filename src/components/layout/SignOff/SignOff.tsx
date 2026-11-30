/**
 * SignOff: the "get in touch" block that closes every page (in SiteFooter). No padding of
 * its own: its parent spaces it. Its pixels belong to SiteFooter, which anchors them to the
 * bottom of the page.
 *
 * A11y notes:
 * - A Section, so a named region with its own heading (level 2 by default).
 * - Pass kit Links as children for the actions; they wrap in a Cluster.
 */
import type { ReactNode } from 'react';
import { Text } from '../../ui/Text';
import { Cluster } from '../Cluster';
import { Section } from '../Section';
import type { HeadingLevel } from '../../ui/Heading';

export interface SignOffProps {
  title: string;
  body: ReactNode;
  headingLevel?: HeadingLevel;
  /** Shown between the body and the actions, e.g. contact details. */
  details?: ReactNode;
  /** The actions: kit Links. */
  children: ReactNode;
  /** Lets a link jump here (e.g. #contact). */
  id?: string;
}

export function SignOff({ title, body, headingLevel = 2, details, children, id }: SignOffProps) {
  return (
    <Section id={id} title={title} headingLevel={headingLevel} headingSize="l" spacing="none">
      <Text>{body}</Text>
      {details}
      <Cluster>{children}</Cluster>
    </Section>
  );
}
