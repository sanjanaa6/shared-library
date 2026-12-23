import * as React from 'react';
import { cn } from '../../utils/cn';

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  /** Tooltip message shown on hover or focus. */
  content: React.ReactNode;
  /** Preferred side relative to the trigger element. */
  side?: TooltipSide;
  /** Trigger element. */
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
  className?: string;
}

const SIDE_CLASSES: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

/**
 * Lightweight hover and keyboard-focus tooltip with accessible aria-describedby wiring.
 */
export function Tooltip({ content, side = 'top', children, className }: TooltipProps) {
  const [visible, setVisible] = React.useState(false);
  const tooltipId = React.useId();

  const trigger = React.cloneElement(children, {
    'aria-describedby': visible ? tooltipId : children.props['aria-describedby'],
    onMouseEnter: (event: React.MouseEvent<HTMLElement>) => {
      setVisible(true);
      children.props.onMouseEnter?.(event);
    },
    onMouseLeave: (event: React.MouseEvent<HTMLElement>) => {
      setVisible(false);
      children.props.onMouseLeave?.(event);
    },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      setVisible(true);
      children.props.onFocus?.(event);
    },
    onBlur: (event: React.FocusEvent<HTMLElement>) => {
      setVisible(false);
      children.props.onBlur?.(event);
    },
  });

  return (
    <span className="relative inline-flex">
      {trigger}
      {visible ? (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-50 whitespace-nowrap rounded-md border border-border bg-foreground px-2.5 py-1 text-xs font-medium text-background shadow-sm',
            'animate-ui-fade-in motion-reduce:animate-none',
            SIDE_CLASSES[side],
            className
          )}
        >
          {content}
        </span>
      ) : null}
    </span>
  );
}
