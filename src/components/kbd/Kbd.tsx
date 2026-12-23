import * as React from 'react';
import { cn } from '../../utils/cn';

export interface KbdProps extends React.ComponentPropsWithoutRef<'kbd'> {
  size?: 'sm' | 'md';
}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size = 'md', ...props }, ref) => {
    return (
      <kbd
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-sm border border-border border-b-2 bg-muted font-mono font-medium text-muted-foreground shadow-xs select-none',
          size === 'sm' ? 'min-w-5 px-1 py-0.5 text-[10px] leading-none' : 'min-w-6 px-1.5 py-0.5 text-xs leading-tight',
          className
        )}
        {...props}
      />
    );
  }
);

Kbd.displayName = 'Kbd';
