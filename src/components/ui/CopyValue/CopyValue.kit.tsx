import { CopyValue } from './CopyValue';

export const meta = {
  name: 'CopyValue',
  description:
    'A contact detail as a link, with a copy button beside it. The icon turns to a tick and "Copied" is announced.',
};

export default function CopyValueKit() {
  return (
    <CopyValue
      value="hello@example.com"
      href="mailto:hello@example.com"
      copyLabel="Copy email address"
      copiedLabel="Copied"
      failedLabel="Couldn't copy. Select the address instead."
    />
  );
}
