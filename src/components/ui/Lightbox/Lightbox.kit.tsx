import standard from '../../../assets/placeholders/standard.png?responsive';
import { Grid } from '../../layout/Grid';
import { Lightbox } from './Lightbox';

export const meta = {
  name: 'Lightbox',
  description:
    'A thumbnail button that opens the full image in a modal. Same focus rules as Dialog.',
};

export default function LightboxKit() {
  return (
    <Grid>
      <Lightbox
        src={standard}
        alt="Placeholder screen"
        caption="Placeholder screen, enlarged"
        sizes="20rem"
      />
    </Grid>
  );
}
