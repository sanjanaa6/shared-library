import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Kbd } from '../kbd';
import { CommandPalette, type CommandItem } from './CommandPalette';

function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  const [lastAction, setLastAction] = React.useState('None yet');

  const items: CommandItem[] = [
    {
      id: 'new-component',
      label: 'Create new component',
      description: 'Scaffold TSX, CVA variants, and Storybook story',
      group: 'Workspace',
      shortcut: ['C'],
      onSelect: () => setLastAction('Create new component'),
    },
    {
      id: 'toggle-theme',
      label: 'Switch color theme',
      description: 'Toggle between light and dark CSS tokens',
      group: 'Preferences',
      shortcut: ['T'],
      onSelect: () => setLastAction('Switch color theme'),
    },
    {
      id: 'build',
      label: 'Run production build',
      description: 'Compile ESM, CJS, .d.ts, and Tailwind styles.css',
      group: 'Release',
      shortcut: ['⌘', 'B'],
      onSelect: () => setLastAction('Run production build'),
    },
    {
      id: 'publish',
      label: 'Publish package to npm',
      description: 'Verify tarball and push a new version',
      group: 'Release',
      onSelect: () => setLastAction('Publish package to npm'),
    },
  ];

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <Button variant="outline" onClick={() => setOpen(true)} className="gap-3">
        <span>Open Command Palette</span>
        <span className="inline-flex items-center gap-1">
          <Kbd size="sm">Ctrl</Kbd>
          <Kbd size="sm">K</Kbd>
        </span>
      </Button>
      <p className="text-xs text-muted-foreground">
        Last executed: <strong className="text-foreground">{lastAction}</strong>
      </p>
      <CommandPalette open={open} onOpenChange={setOpen} items={items} />
    </div>
  );
}

const meta = {
  title: 'Creative/CommandPalette',
  component: CommandPalette,
  tags: ['autodocs'],
} satisfies Meta<typeof CommandPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => <CommandDemo />,
  args: {
    open: false,
    onOpenChange: () => {},
    items: [],
  },
};
