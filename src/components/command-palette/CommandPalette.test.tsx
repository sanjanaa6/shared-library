import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CommandPalette, type CommandItem } from './CommandPalette';

function Wrapper({ items }: { items: CommandItem[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Launch
      </button>
      <CommandPalette open={open} onOpenChange={setOpen} items={items} />
    </div>
  );
}

describe('CommandPalette', () => {
  it('renders in a portal, locks body scroll, filters, executes with Enter, and restores focus', async () => {
    const user = userEvent.setup();
    const onRun = vi.fn();
    const onOther = vi.fn();

    render(
      <Wrapper
        items={[
          { id: 'build', label: 'Run Build', onSelect: onRun },
          { id: 'theme', label: 'Switch Theme', onSelect: onOther },
        ]}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Launch' });
    await user.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Command palette' });
    expect(dialog.parentElement).toBe(document.body);
    expect(document.body.style.overflow).toBe('hidden');

    const input = screen.getByRole('combobox');
    await user.type(input, 'build');
    expect(screen.queryByRole('option', { name: 'Switch Theme' })).not.toBeInTheDocument();

    await user.keyboard('{Enter}');
    expect(onRun).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('closes on Escape without firing an action', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<Wrapper items={[{ id: 'a', label: 'Action A', onSelect }]} />);
    await user.click(screen.getByRole('button', { name: 'Launch' }));
    await user.keyboard('{Escape}');

    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
