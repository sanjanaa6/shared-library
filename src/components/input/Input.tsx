import * as React from 'react';
import { cn } from '../../utils/cn';
import { inputVariants, type InputVariants } from './Input.variants';

export interface InputProps
  extends Omit<React.ComponentPropsWithoutRef<'input'>, 'size'>,
    InputVariants {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, isInvalid, type = 'text', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={isInvalid || undefined}
        className={cn(inputVariants({ size, isInvalid }), className)}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
