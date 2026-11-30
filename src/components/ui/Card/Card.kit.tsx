import { Grid } from '../../layout/Grid';
import { Heading } from '../Heading';
import { Link } from '../Link';
import { Text } from '../Text';
import { Card } from './Card';

export const meta = {
  name: 'Card',
  description:
    'Raised, sunken and outline surfaces. The last one is "linked": one real link, whole card clickable.',
};

export default function CardKit() {
  return (
    <Grid>
      <Card as="li">
        <Heading level={3} size="xs">
          Raised
        </Heading>
        <Text size="small">The default card.</Text>
      </Card>
      <Card as="li" tone="sunken">
        <Heading level={3} size="xs">
          Sunken
        </Heading>
        <Text size="small">Sits into the page.</Text>
      </Card>
      <Card as="li" tone="outline" linked>
        <Heading level={3} size="xs">
          <Link href="/">Outline, linked</Link>
        </Heading>
        <Text size="small">Click anywhere on the card.</Text>
      </Card>
    </Grid>
  );
}
