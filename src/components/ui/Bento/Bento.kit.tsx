import case01 from '../../../assets/placeholders/case-01.png?responsive';
import case02 from '../../../assets/placeholders/case-02.png?responsive';
import case03 from '../../../assets/placeholders/case-03.png?responsive';
import portrait from '../../../assets/placeholders/portrait.png?responsive';
import standard from '../../../assets/placeholders/standard.png?responsive';
import { Bento } from './Bento';

export const meta = {
  name: 'Bento',
  description:
    'A full-width gallery in mixed tile sizes, from a repeating seven-tile pattern. Reorder the list to rearrange it. Two columns when narrow.',
};

export default function BentoKit() {
  return (
    <Bento
      label="Example gallery"
      images={[
        { src: case01, alt: 'Example image one, a blue gradient' },
        { src: portrait, alt: 'Example image two, portrait' },
        { src: case02, alt: 'Example image three, a green gradient' },
        { src: standard, alt: 'Example image four' },
        { src: case03, alt: 'Example image five, an orange gradient' },
      ]}
    />
  );
}
