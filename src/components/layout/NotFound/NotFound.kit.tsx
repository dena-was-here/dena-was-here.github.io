import { Text } from '../../ui/Text';

export const meta = {
  name: 'NotFound',
  description:
    'The 404 page body: a pixel 404, an h1, a plain explanation, the home page and CV, and every case study by name. See it at any address that does not exist, e.g. /nope.',
};

// Rendering it here would add a second h1 to this page, so this just points at it.
export default function NotFoundKit() {
  return (
    <Text size="small" tone="muted">
      Visit /404 or any made-up address.
    </Text>
  );
}
