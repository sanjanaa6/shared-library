import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TagInput } from './TagInput';

describe('TagInput', () => {
  it('adds tags on Enter, ignores duplicates, and removes with Backspace', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TagInput defaultValue={['React']} onChange={onChange} />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'TypeScript{Enter}');
    expect(screen.getByText('TypeScript')).toBeInTheDocument();

    // Duplicate (case-insensitive) should be ignored
    await user.type(input, 'react{Enter}');
    expect(screen.getAllByText(/react/i)).toHaveLength(1);

    // Backspace pops last tag when draft is empty
    await user.keyboard('{Backspace}');
    expect(screen.queryByText('TypeScript')).not.toBeInTheDocument();
  });

  it('removes a specific tag when clicking its remove button', async () => {
    const user = userEvent.setup();
    render(<TagInput defaultValue={['Alpha', 'Beta']} />);

    await user.click(screen.getByRole('button', { name: 'Remove Alpha' }));
    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('disables adding beyond maxTags', () => {
    render(<TagInput defaultValue={['One', 'Two']} maxTags={2} />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
