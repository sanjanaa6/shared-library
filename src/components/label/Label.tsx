import * as React from 'react';
import { cn } from '../../utils/cn';

export interface LabelProps extends React.ComponentPropsWithoutRef<'label'> {
  /** Shows a decorative required indicator next to the label text. */
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required = false, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-60',
          className
        )}
        {...props}
      >
        {children}
        {required ? (
          <span className="ml-1 text-danger" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
    );
  }
);

Label.displayName = 'Label';
