import case01 from '../../../assets/placeholders/case-01.png?responsive';
import case02 from '../../../assets/placeholders/case-02.png?responsive';
import portrait from '../../../assets/placeholders/portrait.png?responsive';
import standard from '../../../assets/placeholders/standard.png?responsive';
import type { WallItem } from '../WorkWall';
import { WorkCanvas } from './WorkCanvas';

export const meta = {
  name: 'WorkCanvas',
  description:
    'The work page canvas: drag, or scroll while it fills the screen, to pan; images wrap around endlessly. Hover a tile for its title and the arrow cursor. Touch, narrow or "List view" shows the WorkWall instead.',
};

const blue = 'oklch(48% 0.15 262deg)';
const green = 'oklch(45% 0.11 160deg)';
const one = { href: '/', title: 'Example study one', summary: 'One line about it.', accent: blue };
const two = { href: '/', title: 'Example study two', summary: 'Another line.', accent: green };

const items: WallItem[] = [
  { ...one, key: 'a0', image: case01, primary: true },
  { ...one, key: 'a1', image: portrait, primary: false },
  { ...two, key: 'b0', image: case02, primary: true },
  { ...two, key: 'b1', image: standard, primary: false },
];

export default function WorkCanvasKit() {
  return (
    <WorkCanvas
      title="Work"
      hint="Scroll or drag"
      listLabel="List view"
      items={items}
      headingLevel={3}
    />
  );
}
