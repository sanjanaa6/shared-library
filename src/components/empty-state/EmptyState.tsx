import * as React from 'react';
import { cn } from '../../utils/cn';

export interface EmptyStateProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Icon or small visual shown inside the floating accent ring. */
  icon?: React.ReactNode;
  /** Primary empty-state heading. */
  title: React.ReactNode;
  /** Supporting message explaining what happened or what to do next. */
  description?: React.ReactNode;
  /** Optional call-to-action buttons or links. */
  action?: React.ReactNode;
  /** Visual density variant. */
  compact?: boolean;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, compact = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 text-center',
          compact ? 'px-5 py-8' : 'px-6 py-12',
          className
        )}
        {...props}
      >
        {icon ? (
          <div className="relative mb-4 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute h-16 w-16 rounded-full bg-primary/10 blur-md"
            />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm">
              {icon}
            </div>
          </div>
        ) : null}
        <h3 className={cn('font-semibold tracking-tight text-foreground', compact ? 'text-base' : 'text-lg')}>
          {title}
        </h3>
        {description ? (
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
        {action ? <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">{action}</div> : null}
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';
