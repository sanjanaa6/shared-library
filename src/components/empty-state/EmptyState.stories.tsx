import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { EmptyState } from './EmptyState';

const InboxIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

const meta = {
  title: 'Creative/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[460px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: <InboxIcon />,
    title: 'No deployments yet',
    description:
      'Connect your repository or trigger your first build to see real-time logs and status here.',
    action: (
      <>
        <Button variant="primary">Create Project</Button>
        <Button variant="outline">View Docs</Button>
      </>
    ),
  },
};

export const CompactSearch: Story = {
  args: {
    compact: true,
    icon: <span className="text-lg">⌕</span>,
    title: 'No matching components',
    description: 'Try a broader keyword or clear your active filter tags.',
    action: <Button size="sm" variant="secondary">Clear Filters</Button>,
  },
};
