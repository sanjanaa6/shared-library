import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './Progress';

const meta = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: {
    value: 68,
    label: 'Build progress',
    showValue: true,
    variant: 'primary',
    size: 'md',
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'success', 'warning', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Progress label="Upload" value={45} showValue variant="primary" />
      <Progress label="Tests passing" value={100} showValue variant="success" />
      <Progress label="Bundle budget" value={78} showValue variant="warning" />
      <Progress label="Error threshold" value={92} showValue variant="danger" />
    </div>
  ),
};
