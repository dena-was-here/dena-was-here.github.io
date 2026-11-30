import { KitIndex } from '../components/kit/KitIndex';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { Text } from '../components/ui/Text';
import { site } from '../content/site';
import type { Route } from './+types/kit';

export function meta(): Route.MetaDescriptors {
  return [
    { title: site.pages.kit.title },
    { name: 'description', content: site.pages.kit.description },
  ];
}

export default function Kit() {
  return (
    <Container width="wide">
      <Section title="Kit" headingLevel={1} spacing="compact">
        <Text>{site.pages.kit.description}</Text>
        <KitIndex />
      </Section>
    </Container>
  );
}
