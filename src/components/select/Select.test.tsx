import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Select } from './Select';

describe('Select', () => {
  it('renders options and fires onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Select
        aria-label="Framework"
        placeholder="Select one"
        onChange={onChange}
        options={[
          { value: 'react', label: 'React' },
          { value: 'next', label: 'Next.js' },
        ]}
      />
    );

    await user.selectOptions(screen.getByRole('combobox', { name: 'Framework' }), 'next');
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByRole('combobox', { name: 'Framework' })).toHaveValue('next');
  });
});
