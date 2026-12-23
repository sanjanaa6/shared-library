import * as React from 'react';
import { cn } from '../../utils/cn';

export interface PaginationProps extends Omit<React.ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Number of sibling pages displayed on each side of the current page. */
  siblingCount?: number;
}

function getPageItems(page: number, totalPages: number, siblingCount: number): Array<number | 'ellipsis'> {
  const totalSlots = siblingCount * 2 + 5;
  if (totalPages <= totalSlots) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, totalPages);
  const showLeftDots = left > 2;
  const showRightDots = right < totalPages - 1;

  if (!showLeftDots && showRightDots) {
    const leftRange = Array.from({ length: 3 + siblingCount * 2 }, (_, i) => i + 1);
    return [...leftRange, 'ellipsis', totalPages];
  }
  if (showLeftDots && !showRightDots) {
    const rightCount = 3 + siblingCount * 2;
    const rightRange = Array.from({ length: rightCount }, (_, i) => totalPages - rightCount + 1 + i);
    return [1, 'ellipsis', ...rightRange];
  }

  const mid = Array.from({ length: right - left + 1 }, (_, i) => left + i);
  return [1, 'ellipsis', ...mid, 'ellipsis', totalPages];
}

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  ({ className, page, totalPages, onPageChange, siblingCount = 1, ...props }, ref) => {
    if (totalPages <= 1) return null;

    const current = Math.min(totalPages, Math.max(1, page));
    const items = getPageItems(current, totalPages, siblingCount);

    const buttonBase =
      'inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-md border px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-45';

    return (
      <nav
        ref={ref}
        aria-label="Pagination"
        className={cn('inline-flex items-center gap-1.5', className)}
        {...props}
      >
        <button
          type="button"
          disabled={current <= 1}
          onClick={() => onPageChange(current - 1)}
          aria-label="Previous page"
          className={cn(buttonBase, 'border-border bg-background text-foreground hover:bg-accent')}
        >
          Prev
        </button>

        {items.map((item, idx) =>
          item === 'ellipsis' ? (
            <span
              key={`dots-${idx}`}
              aria-hidden="true"
              className="px-1.5 text-sm text-muted-foreground select-none"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Page ${item}`}
              aria-current={item === current ? 'page' : undefined}
              onClick={() => onPageChange(item)}
              className={cn(
                buttonBase,
                item === current
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:bg-accent'
              )}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          disabled={current >= totalPages}
          onClick={() => onPageChange(current + 1)}
          aria-label="Next page"
          className={cn(buttonBase, 'border-border bg-background text-foreground hover:bg-accent')}
        >
          Next
        </button>
      </nav>
    );
  }
);

Pagination.displayName = 'Pagination';
