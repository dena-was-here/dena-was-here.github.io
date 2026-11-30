/**
 * NotFound: the body of the 404 page (and of unknown case study addresses).
 *
 * A11y notes:
 * - Gives the page its h1, says plainly what happened, and offers ways on: the home page
 *   (the work), the CV, and every case study by name, so it's never a dead end.
 * - The big pixel "404" is decoration (PixelCluster is aria-hidden); the h1 says it in words.
 * - Real links (not a back button), so it works without JS and from a bookmark.
 */
import { List } from '../../ui/List';
import { Link } from '../../ui/Link';
import { PixelCluster } from '../../ui/PixelCluster';
import { Text } from '../../ui/Text';
import { Cluster } from '../Cluster';
import { Container } from '../Container';
import { Section } from '../Section';
import { Stack } from '../Stack';
import styles from './NotFound.module.css';

export interface NotFoundStudy {
  href: string;
  title: string;
  summary: string;
}

export interface NotFoundProps {
  heading: string;
  body: string;
  homeLabel: string;
  cvLabel: string;
  /** Heading over the case study links. */
  workHeading: string;
  studies: readonly NotFoundStudy[];
}

export function NotFound({
  heading,
  body,
  homeLabel,
  cvLabel,
  workHeading,
  studies,
}: NotFoundProps) {
  return (
    <Container>
      <Stack space="m">
        <div className={styles.digits}>
          <PixelCluster text="404" seed={404} />
        </div>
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
      </Stack>
      {studies.length > 0 ? (
        <Section title={workHeading} headingSize="m" spacing="compact">
          <List variant="pixel">
            {studies.map((study) => (
              <li key={study.href}>
                <Stack space="3xs">
                  <Link href={study.href}>{study.title}</Link>
                  <Text size="small" tone="muted">
                    {study.summary}
                  </Text>
                </Stack>
              </li>
            ))}
          </List>
        </Section>
      ) : null}
    </Container>
  );
}
