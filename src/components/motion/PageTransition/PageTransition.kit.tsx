import { useState } from 'react';
import { Button } from '../../ui/Button';
import { Text } from '../../ui/Text';
import { PageTransition } from './PageTransition';

export const meta = {
  name: 'PageTransition',
  description:
    'The route change: a pixel dissolve, tiles, half white and half in the pixel palette, fading out one by one to reveal the page. Never blocks clicks; reduced motion gets a short fade only.',
};

export default function PageTransitionKit() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Button variant="ghost" onPress={() => setCount(count + 1)}>
        Play the pixels
      </Button>
      <PageTransition transitionKey={String(count)} name="kit">
        <Text size="small" tone="muted">
          Pretend page number {count + 1}.
        </Text>
      </PageTransition>
    </>
  );
}
