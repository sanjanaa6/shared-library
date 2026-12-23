import * as React from 'react';
import { cn } from '../../utils/cn';

export interface CheckboxProps extends Omit<React.ComponentPropsWithoutRef<'input'>, 'type'> {
  /** Optional label displayed next to the checkbox. */
  label?: React.ReactNode;
  /** Optional helper text displayed underneath the label. */
  description?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, id, label, description, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    const control = (
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        disabled={disabled}
        className={cn(
          'peer h-4 w-4 shrink-0 rounded-sm border border-input bg-background accent-primary',
          'transition-colors cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );

    if (!label && !description) {
      return control;
    }

    return (
      <div className="inline-flex items-start gap-2.5">
        <div className="flex h-5 items-center">{control}</div>
        <div className="flex flex-col gap-0.5 leading-tight">
          {label ? (
            <label
              htmlFor={inputId}
              className={cn(
                'text-sm font-medium text-foreground cursor-pointer select-none',
                disabled && 'cursor-not-allowed opacity-60'
              )}
            >
              {label}
            </label>
          ) : null}
          {description ? (
            <span className={cn('text-xs text-muted-foreground', disabled && 'opacity-60')}>
              {description}
            </span>
          ) : null}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
