import { Prose } from './Prose';

export const meta = {
  name: 'Prose',
  description: 'Long-form text, measure capped for comfortable reading.',
};

export default function ProseKit() {
  return (
    <>
      <Prose>
        <p>
          Base size. Lines stop at roughly sixty-five characters however wide the screen gets,
          because nobody enjoys reading a paragraph that runs the full width of an ultrawide
          monitor.
        </p>
        <ul>
          <li>Lists get a little indent</li>
          <li>and their own rhythm</li>
        </ul>
      </Prose>
    </>
  );
}
