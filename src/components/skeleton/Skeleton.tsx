import * as React from 'react';
import { cn } from '../../utils/cn';

export interface SkeletonProps extends React.ComponentPropsWithoutRef<'div'> {
  shape?: 'rect' | 'circle' | 'text';
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, shape = 'rect', ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(
          'animate-pulse bg-secondary motion-reduce:animate-none',
          shape === 'circle' && 'rounded-full',
          shape === 'rect' && 'rounded-md',
          shape === 'text' && 'h-4 w-full rounded-sm',
          className
        )}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';
