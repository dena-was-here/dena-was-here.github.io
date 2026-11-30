import { Text } from '../../ui/Text';

export const meta = {
  name: 'NotFound',
  description:
    'The 404 page body: an h1, a plain explanation and two ways on. See it at any address that does not exist, e.g. /nope.',
};

// Rendering it here would add a second h1 to this page, so this just points at it.
export default function NotFoundKit() {
  return (
    <Text size="small" tone="muted">
      Visit /404 or any made-up address.
    </Text>
  );
}
