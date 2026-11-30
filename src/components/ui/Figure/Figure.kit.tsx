import portrait from '../../../assets/placeholders/portrait.png?responsive';
import standard from '../../../assets/placeholders/standard.png?responsive';
import { Figure } from './Figure';

export const meta = {
  name: 'Figure',
  description: 'Image plus caption, or a pair side by side (each in its own frame, same height).',
};

export default function FigureKit() {
  return (
    <>
      <Figure
        src={standard}
        alt="Placeholder screen"
        caption="A caption gives context the alt text doesn't need to repeat."
        sizes="(min-width: 60rem) 40rem, 100vw"
      />
      <Figure
        images={[
          { src: standard, alt: 'Placeholder desktop screen' },
          { src: portrait, alt: 'Placeholder mobile screen' },
        ]}
        caption="A pair: the same height, each in its own frame. Stacks when narrow."
      />
      <Figure
        images={[
          { src: portrait, alt: 'Placeholder illustration one' },
          { src: portrait, alt: 'Placeholder illustration two' },
          { src: portrait, alt: 'Placeholder illustration three' },
        ]}
        keepRow
        caption="keepRow: stays in a row when narrow, for illustrations that still read small."
      />
    </>
  );
}
