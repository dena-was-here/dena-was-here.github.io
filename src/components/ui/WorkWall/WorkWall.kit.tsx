import case01 from '../../../assets/placeholders/case-01.png?responsive';
import case02 from '../../../assets/placeholders/case-02.png?responsive';
import portrait from '../../../assets/placeholders/portrait.png?responsive';
import standard from '../../../assets/placeholders/standard.png?responsive';
import { WorkWall, type WallItem } from './WorkWall';

export const meta = {
  name: 'WorkWall',
  description:
    'Images scattered on the wall from a repeating pattern, no manual layout. One named link per study; extra tiles are pointer shortcuts. Narrow it to see the single column.',
};

const blue = 'oklch(48% 0.15 262deg)';
const green = 'oklch(45% 0.11 160deg)';

const items: WallItem[] = [
  { key: 'a0', href: '/', title: 'Example study one', image: case01, accent: blue, primary: true },
  {
    key: 'a1',
    href: '/',
    title: 'Example study one',
    image: portrait,
    accent: blue,
    primary: false,
  },
  { key: 'b0', href: '/', title: 'Example study two', image: case02, accent: green, primary: true },
  {
    key: 'b1',
    href: '/',
    title: 'Example study two',
    image: standard,
    accent: green,
    primary: false,
  },
];

export default function WorkWallKit() {
  return <WorkWall items={items} />;
}
