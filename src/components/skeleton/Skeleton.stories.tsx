import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CardPlaceholder: Story = {
  render: () => (
    <div className="flex w-80 items-start gap-3 rounded-lg border border-border bg-card p-4">
      <Skeleton shape="circle" className="h-10 w-10 shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton shape="text" className="w-2/3" />
        <Skeleton shape="text" />
        <Skeleton shape="text" className="w-4/5" />
      </div>
    </div>
  ),
};
