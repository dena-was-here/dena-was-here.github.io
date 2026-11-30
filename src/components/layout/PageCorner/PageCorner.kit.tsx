import { PixelCluster } from '../../ui/PixelCluster';
import { Text } from '../../ui/Text';
import { PageCorner } from './PageCorner';

export const meta = {
  name: 'PageCorner',
  description:
    'Decoration hard in the top-right corner of the page, on the top edge. Here it sits in the corner of this example box; on a page it is the corner of the page. Click the pixels (or Tab to the hidden button) and they play the Game of Life for about six seconds.',
};

export default function PageCornerKit() {
  return (
    <>
      <PageCorner playLabel="Play with the pixels">
        <PixelCluster cols={10} rows={5} seed={21} size="m" />
      </PageCorner>
      <Text size="small" tone="muted">
        The pixels are in the top-right corner. Hover to paint; click to play.
      </Text>
    </>
  );
}
