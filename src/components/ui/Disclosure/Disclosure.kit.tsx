import { Disclosure } from './Disclosure';

export const meta = {
  name: 'Disclosure',
  description:
    'Show and hide one panel, under a heading (level 3 here). Accordion is a stack of them.',
};

export default function DisclosureKit() {
  return (
    <Disclosure title="What I would do differently" headingLevel={3}>
      <p>Panel content. Collapsed text can still be found with find-in-page where supported.</p>
    </Disclosure>
  );
}
