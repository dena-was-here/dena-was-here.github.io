import { Callout } from './Callout';

export const meta = {
  name: 'Callout',
  description:
    'A boxed note. "highlight" pulls a point out of a case study, like the UI fixit list.',
};

export default function CalloutKit() {
  return (
    <>
      <Callout title="A highlighted point">
        <p>One idea from a case study, pulled out so it catches the eye when scrolling.</p>
      </Callout>
    </>
  );
}
