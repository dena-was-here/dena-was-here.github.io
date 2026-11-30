import { Section } from './Section';

export const meta = {
  name: 'Section',
  description:
    'A named region: <section aria-labelledby> wired to its own heading. Shown with compact spacing.',
};

export default function SectionKit() {
  return (
    <Section title="A section title" eyebrow="Eyebrow" headingLevel={3} spacing="compact">
      <p>Section content sits under the heading, with the gap from the space scale.</p>
    </Section>
  );
}
