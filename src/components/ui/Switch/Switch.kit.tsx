import { Cluster } from '../../layout/Cluster';
import { Switch } from './Switch';

export const meta = {
  name: 'Switch',
  description: 'An on/off setting that applies straight away. Off, on, and disabled.',
};

export default function SwitchKit() {
  return (
    <Cluster space="l">
      <Switch>Off by default</Switch>
      <Switch defaultSelected>On</Switch>
      <Switch isDisabled>Disabled</Switch>
    </Cluster>
  );
}
