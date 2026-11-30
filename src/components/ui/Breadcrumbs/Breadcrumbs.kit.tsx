import { Breadcrumbs } from './Breadcrumbs';

export const meta = {
  name: 'Breadcrumbs',
  description: 'Where this page sits. The last crumb is the current page and is not a link.',
};

export default function BreadcrumbsKit() {
  return <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Kit' }]} />;
}
