import * as React from 'react';
import { cn } from '../../utils/cn';
import { progressBarVariants, type ProgressBarVariants } from './Progress.variants';

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<'div'>,
    ProgressBarVariants {
  /** Current numeric value. */
  value: number;
  /** Maximum numeric value. */
  max?: number;
  /** Bar thickness. */
  size?: 'sm' | 'md' | 'lg';
  /** Optional visible label above the bar. */
  label?: string;
  /** Displays formatted percentage next to the label. */
  showValue?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value,
      max = 100,
      variant,
      size = 'md',
      label,
      showValue = false,
      ...props
    },
    ref
  ) => {
    const safeMax = max > 0 ? max : 100;
    const clamped = Math.min(safeMax, Math.max(0, value));
    const percent = Math.round((clamped / safeMax) * 100);

    return (
      <div ref={ref} className={cn('w-full space-y-1.5', className)} {...props}>
        {label || showValue ? (
          <div className="flex items-center justify-between gap-2 text-xs">
            {label ? <span className="font-medium text-foreground">{label}</span> : <span />}
            {showValue ? (
              <span className="font-medium text-muted-foreground tabular-nums">{percent}%</span>
            ) : null}
          </div>
        ) : null}
        <div
          role="progressbar"
          aria-label={label ?? 'Progress'}
          aria-valuemin={0}
          aria-valuemax={safeMax}
          aria-valuenow={clamped}
          className={cn(
            'w-full overflow-hidden rounded-full bg-secondary',
            size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2'
          )}
        >
          <div
            className={progressBarVariants({ variant })}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }
);

Progress.displayName = 'Progress';
