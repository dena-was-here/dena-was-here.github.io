import { ProcessStep, ProcessSteps } from './ProcessStep';

export const meta = {
  name: 'ProcessStep',
  description:
    'Numbered steps in an ordered list. Numbers come from the list, so they never drift.',
};

export default function ProcessStepKit() {
  return (
    <ProcessSteps>
      <ProcessStep title="Listen">
        <p>Placeholder: who I talked to and what they said.</p>
      </ProcessStep>
      <ProcessStep title="Sketch">
        <p>Placeholder: the rough ideas, most of them bad.</p>
      </ProcessStep>
      <ProcessStep title="Ship">
        <p>Placeholder: what actually went out the door.</p>
      </ProcessStep>
    </ProcessSteps>
  );
}
