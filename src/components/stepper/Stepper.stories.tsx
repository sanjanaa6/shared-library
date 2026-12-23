import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Stepper, type StepItem } from './Stepper';

const STEPS: StepItem[] = [
  { id: 'account', title: 'Account', description: 'Basic details' },
  { id: 'tokens', title: 'Tokens', description: 'Theme palette' },
  { id: 'review', title: 'Review', description: 'Check exports' },
  { id: 'publish', title: 'Publish', description: 'Ship to npm' },
];

function InteractiveStepper() {
  const [step, setStep] = React.useState(1);

  return (
    <div className="w-[620px] max-w-full space-y-6">
      <Stepper steps={STEPS} currentStep={step} onStepClick={setStep} />
      <div className="flex justify-center gap-3">
        <Button variant="outline" size="sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Back
        </Button>
        <Button
          size="sm"
          disabled={step >= STEPS.length}
          onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
        >
          {step === STEPS.length - 1 ? 'Finish' : 'Next Step'}
        </Button>
      </div>
    </div>
  );
}

const meta = {
  title: 'Creative/Stepper',
  component: Stepper,
  tags: ['autodocs'],
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => <InteractiveStepper />,
  args: { steps: STEPS, currentStep: 1 },
};

export const Vertical: Story = {
  render: () => (
    <div className="w-72">
      <Stepper
        orientation="vertical"
        currentStep={2}
        steps={[
          { id: 's1', title: 'Design tokens created', description: 'Light & dark themes ready' },
          { id: 's2', title: 'Components built', description: 'CVA variants + Storybook' },
          { id: 's3', title: 'Bundle verification', description: 'Typecheck & tarball dry run', status: 'error' },
          { id: 's4', title: 'Publish v0.2.0', description: 'Release to npm registry' },
        ]}
      />
    </div>
  ),
  args: { steps: STEPS, currentStep: 2 },
};
