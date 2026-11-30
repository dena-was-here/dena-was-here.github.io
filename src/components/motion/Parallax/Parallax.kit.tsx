import landscape from '../../../assets/placeholders/landscape.png?responsive';
import { Image } from '../../ui/Image';
import { Parallax } from './Parallax';

export const meta = {
  name: 'Parallax',
  description: 'A small drift on scroll, CSS only. Reduced motion: still.',
};

export default function ParallaxKit() {
  return (
    <Parallax>
      <Image src={landscape} alt="" ratio="16/9" sizes="(min-width: 60rem) 60rem, 100vw" />
    </Parallax>
  );
}
