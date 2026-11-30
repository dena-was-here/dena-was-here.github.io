import { useState } from 'react';
import landscape from '../../../assets/placeholders/landscape.png?responsive';
import { Grid } from '../../layout/Grid';
import { Button } from '../../ui/Button';
import { Image } from '../../ui/Image';
import { SharedElement } from './SharedElement';

export const meta = {
  name: 'SharedElement',
  description:
    'Elements with the same id morph into each other. Press the button to move the image. Reduced motion: it just jumps.',
};

export default function SharedElementKit() {
  const [side, setSide] = useState<'start' | 'end'>('start');
  const image = (
    <SharedElement id="kit-shared">
      <Image src={landscape} alt="" ratio="16/9" sizes="20rem" />
    </SharedElement>
  );
  return (
    <>
      <Button variant="secondary" onPress={() => setSide(side === 'start' ? 'end' : 'start')}>
        Move image
      </Button>
      <Grid>
        <div>{side === 'start' ? image : null}</div>
        <div>{side === 'end' ? image : null}</div>
      </Grid>
    </>
  );
}
