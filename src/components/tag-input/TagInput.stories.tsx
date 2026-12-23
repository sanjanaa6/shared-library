import type { Meta, StoryObj } from '@storybook/react-vite';
import { TagInput } from './TagInput';

const meta = {
  title: 'Creative/TagInput',
  component: TagInput,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TagInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: ['React', 'TypeScript', 'Tailwind'],
    placeholder: 'Add skill and press Enter...',
  },
};

export const WithLimit: Story = {
  args: {
    defaultValue: ['Design', 'Frontend'],
    maxTags: 4,
    placeholder: 'Up to 4 tags...',
  },
};

export const Invalid: Story = {
  args: {
    isInvalid: true,
    defaultValue: ['Missing'],
  },
};
