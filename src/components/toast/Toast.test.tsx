import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ToastProvider } from './Toast';
import { useToast } from './Toast.context';

function Trigger({ duration = 4000 }: { duration?: number }) {
  const { toast } = useToast();
  return (
    <button
      type="button"
      onClick={() => toast({ title: 'Saved!', variant: 'success', duration })}
    >
      Notify
    </button>
  );
}

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('preserves remaining duration when paused on hover', () => {
    render(
      <ToastProvider>
        <Trigger duration={4000} />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Notify' }));
    const toast = screen.getByRole('status');
    expect(toast).toBeInTheDocument();

    // Advance 2500ms (1500ms remaining)
    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();

    // Pause for 5000ms — toast must stay visible
    fireEvent.mouseEnter(toast);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();

    // Resume — should still be visible at 1000ms, then dismiss at 1500ms (NOT 4000ms!)
    fireEvent.mouseLeave(toast);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('dismisses manually when clicking the close button', () => {
    render(
      <ToastProvider>
        <Trigger duration={0} />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Notify' }));
    expect(screen.getByRole('status')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
