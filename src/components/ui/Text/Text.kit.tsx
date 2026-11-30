import { Text } from './Text';

export const meta = {
  name: 'Text',
  description:
    'Body copy outside long-form prose. Sizes small, base, lead; tones default and muted.',
};

export default function TextKit() {
  return (
    <>
      <Text size="lead">Lead: a sentence that sets things up.</Text>
      <Text>Base: the everyday paragraph.</Text>
      <Text size="small" tone="muted">
        Small and muted: for the fine print nobody reads but everybody should.
      </Text>
    </>
  );
}
