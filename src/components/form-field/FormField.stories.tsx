import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../input';
import { FormField } from './FormField';

const meta = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithHelperText: Story = {
  args: {
    label: 'Work email',
    required: true,
    helperText: 'We will only use this for release notifications.',
    children: <Input type="email" placeholder="you@company.com" />,
  },
};

export const WithError: Story = {
  args: {
    label: 'Username',
    required: true,
    error: 'Username is already taken.',
    children: <Input defaultValue="sanjana" />,
  },
};
