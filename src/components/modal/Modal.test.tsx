import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useDisclosure } from '../../hooks';
import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle } from './Modal';

function ModalHarness() {
  const { isOpen, open, setOpen } = useDisclosure();
  return (
    <div>
      <button type="button" onClick={open}>
        Open Dialog
      </button>
      <Modal open={isOpen} onOpenChange={setOpen}>
        <ModalHeader>
          <ModalTitle>Confirm Action</ModalTitle>
          <ModalDescription>Are you sure you want to continue?</ModalDescription>
        </ModalHeader>
        <ModalContent>
          <button type="button">Confirm</button>
        </ModalContent>
      </Modal>
    </div>
  );
}

describe('Modal', () => {
  it('renders in a portal, locks scroll, closes on Escape, and restores focus', async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);

    const trigger = screen.getByRole('button', { name: 'Open Dialog' });
    await user.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Confirm Action' });
    expect(dialog).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('closes via header close button', async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);

    await user.click(screen.getByRole('button', { name: 'Open Dialog' }));
    await user.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
