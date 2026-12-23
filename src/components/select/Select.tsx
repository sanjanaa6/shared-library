import * as React from 'react';
import { cn } from '../../utils/cn';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.ComponentPropsWithoutRef<'select'>, 'size'> {
  options?: SelectOption[];
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  isInvalid?: boolean;
}

/**
 * Styled accessible native select control with consistent sizing, chevron icon,
 * and FormField invalid-state support.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      options,
      placeholder,
      size = 'md',
      isInvalid = false,
      children,
      defaultValue,
      value,
      ...props
    },
    ref
  ) => {
    const resolvedDefault =
      value === undefined && defaultValue === undefined && placeholder ? '' : defaultValue;

    return (
      <div className="relative w-full">
        <select
          ref={ref}
          value={value}
          defaultValue={resolvedDefault}
          aria-invalid={isInvalid || undefined}
          className={cn(
            'flex w-full appearance-none rounded-md border bg-background pr-9 text-foreground shadow-xs transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
            'disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',
            size === 'sm'
              ? 'h-8 pl-2.5 text-xs'
              : size === 'lg'
                ? 'h-11 pl-4 text-base'
                : 'h-10 pl-3 text-sm',
            isInvalid
              ? 'border-danger focus-visible:ring-danger'
              : 'border-input focus-visible:ring-ring aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger',
            className
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        >
          <path d="m6 8 4 4 4-4" />
        </svg>
      </div>
    );
  }
);

Select.displayName = 'Select';
