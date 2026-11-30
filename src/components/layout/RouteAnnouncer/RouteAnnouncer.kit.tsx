import { Text } from '../../ui/Text';

export const meta = {
  name: 'RouteAnnouncer',
  description:
    'Invisible by design. On client-side navigation it moves focus to the new h1 and announces the page title. The real one lives in the root layout; a second copy here would double-announce.',
};

export default function RouteAnnouncerKit() {
  return (
    <Text size="small" tone="muted">
      Try it: tab to a link in the header, press Enter, and focus lands on the new page title.
    </Text>
  );
}
