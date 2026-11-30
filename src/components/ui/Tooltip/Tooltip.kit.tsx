import { IconButton } from '../IconButton';
import { Tooltip } from './Tooltip';

export const meta = {
  name: 'Tooltip',
  description:
    'A hint on hover or focus. Never essential info: the button below is already named "Copy email address", so screen readers skip the tooltip.',
};

export default function TooltipKit() {
  return (
    <Tooltip content="Copy email address" repeatsName>
      <IconButton label="Copy email address" icon="copy" variant="ghost" />
    </Tooltip>
  );
}
