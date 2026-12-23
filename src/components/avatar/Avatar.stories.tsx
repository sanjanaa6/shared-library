import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: {
    alt: 'Sanjana Singh',
    size: 'md',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm" alt="Alex Rivera" />
      <Avatar size="md" alt="Sanjana Singh" />
      <Avatar size="lg" alt="Maya Patel" />
    </div>
  ),
};

export const BrokenImageFallback: Story = {
  args: {
    src: 'https://invalid.example.com/missing.png',
    alt: 'Jordan Lee',
  },
};
