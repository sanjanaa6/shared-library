import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd } from './Kbd';

const meta = {
  title: 'Creative/Kbd',
  component: Kbd,
  tags: ['autodocs'],
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: '⌘K',
  },
};

export const Shortcuts: Story = {
  render: () => (
    <div className="flex flex-col gap-3 text-sm text-foreground">
      <div className="flex items-center justify-between gap-8">
        <span>Open command palette</span>
        <span className="inline-flex items-center gap-1">
          <Kbd>Ctrl</Kbd>
          <span className="text-muted-foreground">+</span>
          <Kbd>K</Kbd>
        </span>
      </div>
      <div className="flex items-center justify-between gap-8">
        <span>Quick save</span>
        <span className="inline-flex items-center gap-1">
          <Kbd size="sm">⌘</Kbd>
          <Kbd size="sm">S</Kbd>
        </span>
      </div>
      <div className="flex items-center justify-between gap-8">
        <span>Close overlay</span>
        <Kbd>Esc</Kbd>
      </div>
    </div>
  ),
};
