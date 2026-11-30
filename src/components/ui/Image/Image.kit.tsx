import landscape from '../../../assets/placeholders/landscape.png?responsive';
import { Grid } from '../../layout/Grid';
import { Image } from './Image';

export const meta = {
  name: 'Image',
  description:
    'Build-time AVIF/WebP/PNG sources, intrinsic size set, lazy unless priority. Intrinsic (figures) or cropped to 16/9 (case study covers).',
};

export default function ImageKit() {
  return (
    <Grid>
      <Image src={landscape} alt="Placeholder image, intrinsic ratio" sizes="20rem" />
      <Image
        src={landscape}
        alt="Placeholder image cropped to 16 by 9"
        ratio="16/9"
        sizes="20rem"
      />
    </Grid>
  );
}
