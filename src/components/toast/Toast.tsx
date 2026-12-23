import * as React from 'react';
import { cn } from '../../utils/cn';
import { ToastContext, type ToastOptions, type ToastVariant } from './Toast.context';

interface ToastRecord extends ToastOptions {
  id: string;
  variant: ToastVariant;
  duration: number;
}

const VARIANT_STYLES: Record<ToastVariant, { bar: string; badge: string; glyph: string }> = {
  info: {
    bar: 'bg-info',
    badge: 'bg-info-subtle text-info-subtle-foreground border-info-border',
    glyph: 'i',
  },
  success: {
    bar: 'bg-success',
    badge: 'bg-success-subtle text-success-subtle-foreground border-success-border',
    glyph: '✓',
  },
  warning: {
    bar: 'bg-warning',
    badge: 'bg-warning-subtle text-warning-subtle-foreground border-warning-border',
    glyph: '!',
  },
  danger: {
    bar: 'bg-danger',
    badge: 'bg-danger-subtle text-danger-subtle-foreground border-danger-border',
    glyph: '×',
  },
};

function ToastItem({
  item,
  onDismiss,
}: {
  item: ToastRecord;
  onDismiss: (id: string) => void;
}) {
  const [paused, setPaused] = React.useState(false);
  const remainingRef = React.useRef(item.duration);
  const startedAtRef = React.useRef<number | null>(null);
  const styles = VARIANT_STYLES[item.variant];

  React.useEffect(() => {
    if (item.duration <= 0) return;

    if (paused) {
      if (startedAtRef.current !== null) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
        startedAtRef.current = null;
      }
      return;
    }

    if (remainingRef.current <= 0) {
      onDismiss(item.id);
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingRef.current = 0;
      startedAtRef.current = null;
      onDismiss(item.id);
    }, remainingRef.current);

    return () => {
      window.clearTimeout(timer);
      if (startedAtRef.current !== null) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
        startedAtRef.current = null;
      }
    };
  }, [item.id, item.duration, paused, onDismiss]);

  return (
    <div
      role="status"
      aria-live={item.variant === 'danger' ? 'assertive' : 'polite'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn(
        'pointer-events-auto relative w-80 overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-md',
        'animate-ui-slide-in-right motion-reduce:animate-none'
      )}
    >
      <div className="flex items-start gap-3 p-3.5">
        <span
          aria-hidden="true"
          className={cn(
            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
            styles.badge
          )}
        >
          {styles.glyph}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug text-card-foreground">{item.title}</p>
          {item.description ? (
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => onDismiss(item.id)}
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          ×
        </button>
      </div>
      {item.duration > 0 ? (
        <div className="h-0.5 w-full bg-border/60">
          <div
            className={cn(
              'h-full origin-left animate-ui-shrink-x motion-reduce:animate-none',
              styles.bar
            )}
            style={{
              animationDuration: `${item.duration}ms`,
              animationPlayState: paused ? 'paused' : 'running',
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

export interface ToastProviderProps {
  children: React.ReactNode;
  /** Maximum visible toasts stacked at once. */
  maxToasts?: number;
}

/**
 * Provides stackable, auto-dismissing toast notifications with hover-to-pause progress bars.
 */
export function ToastProvider({ children, maxToasts = 4 }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastRecord[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clear = React.useCallback(() => {
    setToasts([]);
  }, []);

  const toast = React.useCallback(
    (options: ToastOptions) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const record: ToastRecord = {
        id,
        title: options.title,
        description: options.description,
        variant: options.variant ?? 'info',
        duration: options.duration ?? 4000,
      };
      setToasts((prev) => [...prev.slice(-(maxToasts - 1)), record]);
      return id;
    },
    [maxToasts]
  );

  const value = React.useMemo(() => ({ toast, dismiss, clear }), [toast, dismiss, clear]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-label="Notifications"
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col gap-2.5"
      >
        {toasts.map((item) => (
          <ToastItem key={item.id} item={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
