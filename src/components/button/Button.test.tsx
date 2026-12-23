import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('disables interaction and sets aria-busy when loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick}>
        Saving
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('merges consumer className overrides cleanly', () => {
    render(<Button className="px-10 bg-emerald-600">Custom</Button>);
    const classes = screen.getByRole('button', { name: 'Custom' }).className.split(/\s+/);
    expect(classes).toContain('px-10');
    expect(classes).toContain('bg-emerald-600');
    expect(classes).not.toContain('px-4');
    expect(classes).not.toContain('bg-primary');
  });
});
