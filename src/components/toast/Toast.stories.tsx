import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { ToastProvider } from './Toast';
import { useToast } from './Toast.context';

function ToastTriggers() {
  const { toast } = useToast();

  return (
    <div className="flex flex-wrap gap-2.5">
      <Button
        variant="outline"
        onClick={() =>
          toast({
            variant: 'info',
            title: 'Sync started',
            description: 'Fetching latest design tokens from workspace.',
          })
        }
      >
        Info Toast
      </Button>
      <Button
        variant="primary"
        onClick={() =>
          toast({
            variant: 'success',
            title: 'Published v0.2.0',
            description: 'Your shared library is live on npm.',
          })
        }
      >
        Success Toast
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            variant: 'warning',
            title: 'Check peer deps',
            description: 'React 18 and 19 ranges should stay aligned.',
          })
        }
      >
        Warning Toast
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({
            variant: 'danger',
            title: 'Build failed',
            description: 'TypeScript found 1 unused import.',
          })
        }
      >
        Danger Toast
      </Button>
    </div>
  );
}

const meta = {
  title: 'Creative/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastTriggers />
    </ToastProvider>
  ),
  args: {
    children: null,
  },
};
