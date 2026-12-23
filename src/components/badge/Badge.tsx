import * as React from 'react';
import { cn } from '../../utils/cn';
import { badgeVariants, type BadgeVariants } from './Badge.variants';

export interface BadgeProps extends React.ComponentPropsWithoutRef<'span'>, BadgeVariants {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <span ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props} />
    );
  }
);

Badge.displayName = 'Badge';
