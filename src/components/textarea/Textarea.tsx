import * as React from 'react';
import { cn } from '../../utils/cn';

export interface TextareaProps extends React.ComponentPropsWithoutRef<'textarea'> {
  /** Applies invalid styling and sets aria-invalid. */
  isInvalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, isInvalid = false, rows = 3, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={isInvalid || undefined}
        className={cn(
          'flex min-h-20 w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground shadow-xs',
          'transition-colors placeholder:text-muted-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-50',
          isInvalid
            ? 'border-danger focus-visible:ring-danger'
            : 'border-input focus-visible:ring-ring aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger',
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
