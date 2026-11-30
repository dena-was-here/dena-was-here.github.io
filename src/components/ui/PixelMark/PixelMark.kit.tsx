import { Link } from '../Link';
import { PixelMark } from './PixelMark';

export const meta = {
  name: 'PixelMark',
  description:
    'The logo: four palette pixels before the site name. Twinkles while its link is hovered or focused.',
};

export default function PixelMarkKit() {
  return (
    <Link href="/kit" appearance="quiet">
      <PixelMark />
      Hover or tab to me
    </Link>
  );
}
