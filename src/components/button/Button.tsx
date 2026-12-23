import * as React from 'react';
import { cn } from '../../utils/cn';
import { Spinner } from '../spinner';
import { buttonVariants, type ButtonVariants } from './Button.variants';

export interface ButtonProps
  extends React.ComponentPropsWithoutRef<'button'>,
    ButtonVariants {
  /** Shows a loading spinner and disables interaction. */
  isLoading?: boolean;
  /** Optional element rendered before the button label. */
  leftIcon?: React.ReactNode;
  /** Optional element rendered after the button label. */
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      type = 'button',
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        {...props}
      >
        {isLoading ? (
          <Spinner size="sm" label="Loading" className="text-current" />
        ) : leftIcon ? (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        ) : null}
        {children}
        {!isLoading && rightIcon ? (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        ) : null}
      </button>
    );
  }
);

Button.displayName = 'Button';
