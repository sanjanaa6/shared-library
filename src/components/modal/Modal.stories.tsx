import type { Meta, StoryObj } from '@storybook/react-vite';
import { useDisclosure } from '../../hooks';
import { Button } from '../button';
import { FormField } from '../form-field';
import { Input } from '../input';
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from './Modal';

function ModalDemo() {
  const { isOpen, open, close, setOpen } = useDisclosure();

  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal open={isOpen} onOpenChange={setOpen}>
        <ModalHeader>
          <ModalTitle>Create Workspace</ModalTitle>
          <ModalDescription>
            Set up a shared UI workspace for your MERN apps.
          </ModalDescription>
        </ModalHeader>
        <ModalContent className="space-y-4">
          <FormField label="Workspace Name" required>
            <Input placeholder="acme-design-system" />
          </FormField>
        </ModalContent>
        <ModalFooter>
          <Button variant="outline" onClick={close}>
            Cancel
          </Button>
          <Button onClick={close}>Create</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

const meta = {
  title: 'Overlays/Modal',
  component: Modal,
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => <ModalDemo />,
  args: {
    open: false,
    onOpenChange: () => {},
    children: null,
  },
};
