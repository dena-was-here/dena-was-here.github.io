/**
 * NotFound: the body of the 404 page (and of unknown case study addresses).
 *
 * A11y notes:
 * - Gives the page its h1, says plainly what happened, and offers two ways on (the home
 *   page, which is the work, and the CV).
 * - Real links (not a back button), so it works without JS and from a bookmark.
 */
import { Link } from '../../ui/Link';
import { Text } from '../../ui/Text';
import { Cluster } from '../Cluster';
import { Container } from '../Container';
import { Section } from '../Section';

export interface NotFoundProps {
  heading: string;
  body: string;
  homeLabel: string;
  cvLabel: string;
}

export function NotFound({ heading, body, homeLabel, cvLabel }: NotFoundProps) {
  return (
    <Container>
      <Section title={heading} headingLevel={1} headingSize="wordmark" spacing="compact">
        <Text size="lead">{body}</Text>
        <Cluster>
          <Link href="/" appearance="button">
            {homeLabel}
          </Link>
          <Link href="/cv" withArrow>
            {cvLabel}
          </Link>
        </Cluster>
      </Section>
    </Container>
  );
}
