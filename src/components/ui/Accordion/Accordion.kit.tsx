import { Accordion } from './Accordion';

export const meta = {
  name: 'Accordion',
  description: 'A group of disclosures with heading triggers. One open at a time by default.',
};

export default function AccordionKit() {
  return (
    <Accordion
      headingLevel={3}
      defaultExpandedKeys={['one']}
      items={[
        { id: 'one', title: 'First item', content: <p>Open by default.</p> },
        { id: 'two', title: 'Second item', content: <p>Opening this closes the first.</p> },
        {
          id: 'three',
          title: 'Third item',
          content: <p>Arrow keys are not needed here; Tab is.</p>,
        },
      ]}
    />
  );
}
