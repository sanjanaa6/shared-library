import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Stepper } from './Stepper';

describe('Stepper', () => {
  it('allows clicking completed steps and ignores future steps', async () => {
    const user = userEvent.setup();
    const onStepClick = vi.fn();

    render(
      <Stepper
        currentStep={1}
        onStepClick={onStepClick}
        steps={[
          { id: 'one', title: 'Step One' },
          { id: 'two', title: 'Step Two' },
          { id: 'three', title: 'Step Three' },
        ]}
      />
    );

    // Completed step renders as clickable button with checkmark
    await user.click(screen.getByRole('button', { name: '✓' }));
    expect(onStepClick).toHaveBeenCalledWith(0);

    // Future step is not a button
    expect(screen.queryByRole('button', { name: '3' })).not.toBeInTheDocument();
  });
});
