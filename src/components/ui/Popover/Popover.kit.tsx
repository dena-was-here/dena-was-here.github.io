import { DialogTrigger } from 'react-aria-components';
import { IconButton } from '../IconButton';
import { PopoverShell } from './Popover';

export const meta = {
  name: 'Popover',
  description:
    'A small panel that opens under its button, like the phone menu. Escape or a click outside closes it, and focus goes back to the button.',
};

export default function PopoverKit() {
  return (
    <DialogTrigger>
      <IconButton label="Open the example menu" icon="menu" variant="ghost" />
      <PopoverShell label="Example menu">
        <p>Opens right under the button. Tab stays in here; Escape gets you out.</p>
      </PopoverShell>
    </DialogTrigger>
  );
}
