import { Reveal } from './Reveal';

export const meta = {
  name: 'Reveal',
  description:
    'Fades and rises as it scrolls in (CSS scroll-driven, where supported). Content is always there; reduced motion: nothing moves.',
};

export default function RevealKit() {
  return (
    <Reveal>
      <p data-kit-box>Scroll this into view.</p>
    </Reveal>
  );
}
