import * as React from 'react';
import { cn } from '../../utils/cn';
import { Badge } from '../badge';
import { SpotlightCard } from '../spotlight-card';

export type StatTrendDirection = 'up' | 'down' | 'neutral';

export interface StatCardProps extends React.ComponentPropsWithoutRef<'div'> {
  /** Short metric label displayed above the value. */
  label: string;
  /** Formatted metric value (e.g., "₹4.8L", "12,480", "99.98%"). */
  value: React.ReactNode;
  /** Optional trend badge text (e.g., "+18.4%"). */
  trend?: string;
  /** Controls trend badge color and arrow glyph. */
  trendDirection?: StatTrendDirection;
  /** Supporting comparison line (e.g., "vs last 30 days"). */
  caption?: string;
  /** Optional icon displayed in the top-right corner. */
  icon?: React.ReactNode;
  /** Optional numeric series rendered as a crisp inline SVG sparkline. */
  sparkline?: number[];
  /** Visual sparkline style. */
  sparklineVariant?: 'line' | 'bars';
}

function Sparkline({
  data,
  direction,
  variant = 'line',
}: {
  data: number[];
  direction: StatTrendDirection;
  variant?: 'line' | 'bars';
}) {
  const gradientId = React.useId().replace(/:/g, '');
  if (data.length < 2) return null;

  const width = 120;
  const height = 36;
  const pad = 3;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const strokeClass =
    direction === 'up'
      ? 'text-success'
      : direction === 'down'
        ? 'text-danger'
        : 'text-primary';

  if (variant === 'bars') {
    const gap = 3;
    const barW = (width - gap * (data.length - 1)) / data.length;
    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={cn('h-9 w-full overflow-visible', strokeClass)}
        aria-hidden="true"
      >
        {data.map((val, idx) => {
          const normalized = (val - min) / range;
          const barH = Math.max(4, normalized * (height - pad * 2));
          const x = idx * (barW + gap);
          const y = height - barH;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width={barW}
              height={barH}
              rx={2}
              fill="currentColor"
              fillOpacity={0.22 + normalized * 0.68}
            />
          );
        })}
      </svg>
    );
  }

  const points = data.map((val, idx) => {
    const x = pad + (idx / (data.length - 1)) * (width - pad * 2);
    const y = height - pad - ((val - min) / range) * (height - pad * 2);
    return { x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-9 w-full overflow-visible', strokeClass)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={linePath}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last.x} cy={last.y} r="3" fill="currentColor" />
    </svg>
  );
}

/**
 * KPI metric card with subtle spotlight hover, semantic trend badge,
 * and an optional zero-dependency SVG sparkline chart.
 */
export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  (
    {
      className,
      label,
      value,
      trend,
      trendDirection = 'neutral',
      caption,
      icon,
      sparkline,
      sparklineVariant = 'line',
      ...props
    },
    ref
  ) => {
    const badgeVariant =
      trendDirection === 'up'
        ? 'success'
        : trendDirection === 'down'
          ? 'danger'
          : 'secondary';

    const arrow = trendDirection === 'up' ? '↗' : trendDirection === 'down' ? '↘' : '→';

    return (
      <SpotlightCard ref={ref} interactive className={cn('p-5', className)} {...props}>
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          {icon ? (
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              {icon}
            </span>
          ) : null}
        </div>

        <div className="mt-2 flex items-baseline gap-2.5">
          <span className="text-3xl font-bold tracking-tight text-card-foreground tabular-nums">
            {value}
          </span>
          {trend ? (
            <Badge variant={badgeVariant} size="sm">
              <span aria-hidden="true" className="mr-1">
                {arrow}
              </span>
              {trend}
            </Badge>
          ) : null}
        </div>

        {caption ? <p className="mt-1 text-xs text-muted-foreground">{caption}</p> : null}

        {sparkline && sparkline.length >= 2 ? (
          <div className="mt-4">
            <Sparkline data={sparkline} direction={trendDirection} variant={sparklineVariant} />
          </div>
        ) : null}
      </SpotlightCard>
    );
  }
);

StatCard.displayName = 'StatCard';
