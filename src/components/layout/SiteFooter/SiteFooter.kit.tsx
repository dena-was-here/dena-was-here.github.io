import { SiteFooter } from './SiteFooter';

export const meta = {
  name: 'SiteFooter',
  description:
    'The "get in touch" sign-off on every page: email and phone (as text, with copy buttons) and LinkedIn (contact links only when there is a real value), pixels beside it, then the small print. Example values here.',
};

export default function SiteFooterKit() {
  return (
    <SiteFooter
      siteName="Example name"
      location="New Zealand"
      title="Footer example"
      body="A line inviting people to get in touch."
      email="hello@example.com"
      copyEmailLabel="Copy email address"
      copyPhoneLabel="Copy phone number"
      copiedLabel="Copied"
      copyFailedLabel="Couldn't copy. Select it instead."
      phone={'021\u00a0000\u00a00000'}
      phoneHref="tel:+64210000000"
      linkedin={null}
      linkedinLabel="LinkedIn"
    />
  );
}
