import { Button } from './Button';

export const meta = {
  name: 'Button',
  description:
    'For actions. The site uses the ghost style, for Show more on the CV; links styled as buttons share the primary (filled) and secondary (outlined) pills. Always 44px or more.',
};

export default function ButtonKit() {
  return <Button variant="ghost">Show 4 more</Button>;
}
