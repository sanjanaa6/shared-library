import * as React from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  size?: ModalSize;
  /** Accessible label when no ModalTitle is rendered. */
  ariaLabel?: string;
  /** Close when clicking the backdrop overlay. */
  closeOnOverlayClick?: boolean;
  /** Close when pressing Escape. */
  closeOnEscape?: boolean;
  className?: string;
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

interface ModalContextValue {
  titleId: string;
  descriptionId: string;
  onClose: () => void;
}

const ModalContext = React.createContext<ModalContextValue | null>(null);

/**
 * Accessible dialog modal with portal rendering, scroll lock, Tab focus trap,
 * Escape close, and focus restoration.
 */
export function Modal({
  open,
  onOpenChange,
  size = 'md',
  ariaLabel,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className,
  children,
}: ModalProps) {
  const titleId = React.useId();
  const descriptionId = React.useId();
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      const container = dialogRef.current;
      if (!container) return;
      const firstFocusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (firstFocusable ?? container).focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  React.useEffect(() => {
    if (!open || !closeOnEscape) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, closeOnEscape, onOpenChange]);

  const contextValue = React.useMemo<ModalContextValue>(
    () => ({
      titleId,
      descriptionId,
      onClose: () => onOpenChange(false),
    }),
    [titleId, descriptionId, onOpenChange]
  );

  if (!open || typeof document === 'undefined') return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const container = dialogRef.current;
    if (!container) return;
    const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || !container.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !container.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <ModalContext.Provider value={contextValue}>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onKeyDown={handleKeyDown}
      >
        <div
          aria-hidden="true"
          onClick={closeOnOverlayClick ? () => onOpenChange(false) : undefined}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs animate-ui-fade-in motion-reduce:animate-none"
        />
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabel ? undefined : titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          className={cn(
            'relative z-10 w-full rounded-lg border border-border bg-card text-card-foreground shadow-md outline-none',
            'animate-ui-pop-in motion-reduce:animate-none',
            SIZE_CLASSES[size],
            className
          )}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>,
    document.body
  );
}

export interface ModalHeaderProps extends React.ComponentPropsWithoutRef<'div'> {
  /** Shows a close icon button in the top-right corner. */
  showCloseButton?: boolean;
}

export const ModalHeader = React.forwardRef<HTMLDivElement, ModalHeaderProps>(
  ({ className, showCloseButton = true, children, ...props }, ref) => {
    const context = React.useContext(ModalContext);
    return (
      <div
        ref={ref}
        className={cn('flex items-start justify-between gap-4 p-6 pb-3', className)}
        {...props}
      >
        <div className="flex flex-col gap-1.5">{children}</div>
        {showCloseButton && context ? (
          <button
            type="button"
            aria-label="Close modal"
            onClick={context.onClose}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            ×
          </button>
        ) : null}
      </div>
    );
  }
);
ModalHeader.displayName = 'ModalHeader';

export const ModalTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithoutRef<'h2'>
>(({ className, id, ...props }, ref) => {
  const context = React.useContext(ModalContext);
  return (
    <h2
      ref={ref}
      id={id ?? context?.titleId}
      className={cn('text-lg font-semibold leading-tight tracking-tight text-card-foreground', className)}
      {...props}
    />
  );
});
ModalTitle.displayName = 'ModalTitle';

export const ModalDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithoutRef<'p'>
>(({ className, id, ...props }, ref) => {
  const context = React.useContext(ModalContext);
  return (
    <p
      ref={ref}
      id={id ?? context?.descriptionId}
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
});
ModalDescription.displayName = 'ModalDescription';

export const ModalContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('px-6 py-3 text-sm text-card-foreground', className)} {...props} />
));
ModalContent.displayName = 'ModalContent';

export const ModalFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-wrap items-center justify-end gap-2.5 p-6 pt-4', className)}
    {...props}
  />
));
ModalFooter.displayName = 'ModalFooter';
