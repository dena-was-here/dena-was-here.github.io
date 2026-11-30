import type { CSSProperties } from 'react';
import { Cluster } from '../../layout/Cluster';
import { PixelCluster } from './PixelCluster';

export const meta = {
  name: 'PixelCluster',
  description:
    'Decorative pixels from the CV palette, dense in one corner. Pixels pop in, a few twinkle for a moment, and a pointer paints a fading pink trail. The third takes a case study\'s accent (tone="accent"); the fourth draws digits (text="404", the 404 page). Hidden from assistive tech; still under reduced motion.',
};

/** An example case study accent (data, as a study would pass it). */
const exampleAccent = 'oklch(59% 0.24 356deg)';

export default function PixelClusterKit() {
  return (
    <Cluster space="l">
      <PixelCluster cols={14} rows={7} seed={21} />
      <PixelCluster cols={8} rows={4} seed={9} size="m" anchor="bottom-end" />
      <div data-accent="" style={{ '--color-accent': exampleAccent } as CSSProperties}>
        <PixelCluster cols={10} rows={5} seed={4} size="m" tone="accent" />
      </div>
      <PixelCluster text="404" seed={404} size="m" />
    </Cluster>
  );
}
