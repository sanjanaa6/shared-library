import * as React from 'react';
import { cn } from '../../utils/cn';
import { alertVariants, type AlertVariants } from './Alert.variants';

export interface AlertProps extends React.ComponentPropsWithoutRef<'div'>, AlertVariants {}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, role = 'alert', ...props }, ref) => (
    <div ref={ref} role={role} className={cn(alertVariants({ variant }), className)} {...props} />
  )
);
Alert.displayName = 'Alert';

export const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithoutRef<'p'>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('font-semibold leading-snug', className)} {...props} />
));
AlertTitle.displayName = 'AlertTitle';

export const AlertDescription = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-sm opacity-90 leading-relaxed', className)} {...props} />
));
AlertDescription.displayName = 'AlertDescription';
