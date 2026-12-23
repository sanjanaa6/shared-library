import * as React from 'react';
import { cn } from '../../utils/cn';

export interface StepItem {
  id: string;
  title: string;
  description?: string;
  status?: 'default' | 'error';
}

export interface StepperProps extends React.ComponentPropsWithoutRef<'nav'> {
  /** Ordered list of workflow steps. */
  steps: StepItem[];
  /** Zero-based index of the currently active step. */
  currentStep: number;
  /** Optional handler making completed/previous steps clickable. */
  onStepClick?: (index: number) => void;
  /** Layout axis. */
  orientation?: 'horizontal' | 'vertical';
}

/**
 * Multi-step workflow progress indicator for onboarding, checkout, and wizards.
 */
export const Stepper = React.forwardRef<HTMLElement, StepperProps>(
  ({ className, steps, currentStep, onStepClick, orientation = 'horizontal', ...props }, ref) => {
    const isHorizontal = orientation === 'horizontal';

    return (
      <nav ref={ref} aria-label="Progress" className={cn('w-full', className)} {...props}>
        <ol
          className={cn(
            'flex',
            isHorizontal ? 'items-start gap-2' : 'flex-col gap-5'
          )}
        >
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isActive = index === currentStep;
            const isError = step.status === 'error';
            const isLast = index === steps.length - 1;
            const isClickable = Boolean(onStepClick) && (isCompleted || isActive);

            const circle = (
              <span
                className={cn(
                  'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all',
                  isError
                    ? 'border-danger bg-danger-subtle text-danger-subtle-foreground'
                    : isCompleted
                      ? 'border-primary bg-primary text-primary-foreground'
                      : isActive
                        ? 'border-primary bg-background text-primary ring-4 ring-primary/15'
                        : 'border-border bg-background text-muted-foreground'
                )}
              >
                {isError ? '!' : isCompleted ? '✓' : index + 1}
              </span>
            );

            return (
              <li
                key={step.id}
                aria-current={isActive ? 'step' : undefined}
                className={cn(
                  'relative flex',
                  isHorizontal
                    ? 'flex-1 flex-col items-center text-center'
                    : 'items-start gap-3'
                )}
              >
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'transition-colors',
                      isHorizontal
                        ? 'absolute top-4 left-[calc(50%+18px)] right-[calc(-50%+18px)] h-0.5'
                        : 'absolute top-9 bottom-[-14px] left-4 w-0.5',
                      isCompleted ? 'bg-primary' : 'bg-border'
                    )}
                  />
                ) : null}

                {isClickable ? (
                  <button
                    type="button"
                    onClick={() => onStepClick?.(index)}
                    className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {circle}
                  </button>
                ) : (
                  circle
                )}

                <div className={cn(isHorizontal ? 'mt-2.5 px-1' : 'pt-0.5')}>
                  <p
                    className={cn(
                      'text-sm font-medium leading-tight',
                      isActive || isCompleted ? 'text-foreground' : 'text-muted-foreground',
                      isError && 'text-danger'
                    )}
                  >
                    {step.title}
                  </p>
                  {step.description ? (
                    <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Stepper.displayName = 'Stepper';
