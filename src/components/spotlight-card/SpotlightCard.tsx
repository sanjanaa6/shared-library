import * as React from 'react';
import { cn } from '../../utils/cn';

export interface SpotlightCardProps extends React.ComponentPropsWithoutRef<'div'> {
  /** Custom CSS color for the radial cursor glow. Defaults to --ui-spotlight token. */
  spotlightColor?: string;
  /** Radius of the cursor spotlight in pixels. */
  spotlightSize?: number;
  /** Adds subtle lift on hover. */
  interactive?: boolean;
}

/**
 * Elevated surface card with a smooth cursor-tracking radial spotlight glow.
 * Adapts automatically to light/dark themes via the `--ui-spotlight` token.
 */
export const SpotlightCard = React.forwardRef<HTMLDivElement, SpotlightCardProps>(
  (
    {
      className,
      spotlightColor = 'var(--ui-spotlight)',
      spotlightSize = 320,
      interactive = false,
      onPointerMove,
      onPointerLeave,
      children,
      ...props
    },
    ref
  ) => {
    const [coords, setCoords] = React.useState<{ x: number; y: number } | null>(null);

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      setCoords({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
      onPointerMove?.(event);
    };

    const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
      setCoords(null);
      onPointerLeave?.(event);
    };

    return (
      <div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(
          'relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm',
          'transition-all duration-200 motion-reduce:transition-none',
          interactive && 'hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md',
          className
        )}
        {...props}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:hidden"
          style={{
            opacity: coords ? 1 : 0,
            background: coords
              ? `radial-gradient(${spotlightSize}px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 72%)`
              : undefined,
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

SpotlightCard.displayName = 'SpotlightCard';
