import after from '../../../assets/placeholders/after.png?responsive';
import before from '../../../assets/placeholders/before.png?responsive';
import { BeforeAfter } from './BeforeAfter';

export const meta = {
  name: 'BeforeAfter',
  description:
    'Compare two images. Drag the handle, tap the image, or focus the handle and use arrow keys, Home and End.',
};

export default function BeforeAfterKit() {
  return (
    <BeforeAfter
      label="Compare placeholder before and after"
      before={{ src: before, alt: 'Placeholder before image, grey' }}
      after={{ src: after, alt: 'Placeholder after image, blue' }}
      caption="Placeholder images: grey is before, blue is after."
    />
  );
}
