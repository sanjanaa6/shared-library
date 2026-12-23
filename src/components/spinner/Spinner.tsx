import * as React from 'react';
import { cn } from '../../utils/cn';
import { spinnerVariants, type SpinnerVariants } from './Spinner.variants';

export interface SpinnerProps
  extends Omit<React.ComponentPropsWithoutRef<'svg'>, 'children'>,
    SpinnerVariants {
  /** Accessible label announced by screen readers. */
  label?: string;
}

export const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, size, label = 'Loading', ...props }, ref) => {
    return (
      <svg
        ref={ref}
        role="status"
        aria-label={label}
        viewBox="0 0 24 24"
        fill="none"
        className={cn(spinnerVariants({ size }), className)}
        {...props}
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V1C5.925 1 1 5.925 1 12h3zm2 5.291A7.962 7.962 0 014 12H1c0 3.042 1.135 5.824 3 7.938l2-2.647z"
        />
      </svg>
    );
  }
);

Spinner.displayName = 'Spinner';
