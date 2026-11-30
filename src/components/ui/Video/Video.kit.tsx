import landscape from '../../../assets/placeholders/landscape.png?responsive';
import { Video } from './Video';

export const meta = {
  name: 'Video',
  description:
    'Ambient mode: muted loop with a Pause/Play button, paused under reduced motion. Player mode needs captions. No sample clip in the repo yet, so this shows the poster only.',
};

export default function VideoKit() {
  return (
    <Video
      mode="ambient"
      label="Placeholder interaction clip"
      sources={[]}
      poster={landscape.img.src}
      width={landscape.img.w}
      height={landscape.img.h}
    />
  );
}
