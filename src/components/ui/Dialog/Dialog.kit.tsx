import { Dialog } from './Dialog';

export const meta = {
  name: 'Dialog',
  description:
    'Modal dialog. Focus moves in and is trapped, Escape or the backdrop closes it, focus returns to the button.',
};

export default function DialogKit() {
  return (
    <Dialog triggerLabel="Open a dialog" title="A dialog">
      <p>Tab cycles inside here. Escape gets you out. Your focus goes back where it came from.</p>
    </Dialog>
  );
}
