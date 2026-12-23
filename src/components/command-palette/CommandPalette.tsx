import * as React from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { Kbd } from '../kbd';

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  icon?: React.ReactNode;
  shortcut?: string[];
  keywords?: string[];
  onSelect: () => void;
}

export interface CommandPaletteProps {
  /** Controlled open state. */
  open: boolean;
  /** Fired when the palette requests to open or close. */
  onOpenChange: (open: boolean) => void;
  /** Searchable list of commands/actions. */
  items: CommandItem[];
  /** Search input placeholder text. */
  placeholder?: string;
  /** Message shown when no command matches the query. */
  emptyMessage?: string;
  /** Bind global Ctrl+K / Cmd+K shortcut to toggle the palette. */
  enableShortcut?: boolean;
  /** Optional class override for the dialog surface. */
  className?: string;
}

const FOCUSABLE_SELECTOR =
  'input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/**
 * Keyboard-first quick-action & navigation launcher (Ctrl+K / ⌘K).
 * Renders via portal, locks body scroll, traps Tab focus, and restores focus on close.
 */
export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = 'Search commands, components, or actions...',
  emptyMessage = 'No matching commands found.',
  enableShortcut = true,
  className,
}: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!enableShortcut) return;
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [enableShortcut, open, onOpenChange]);

  React.useEffect(() => {
    if (!open || typeof document === 'undefined') return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setQuery('');
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, onOpenChange]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystack = [item.label, item.description ?? '', item.group ?? '', ...(item.keywords ?? [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, Array<{ item: CommandItem; flatIndex: number }>>();
    filtered.forEach((item, flatIndex) => {
      const groupName = item.group ?? 'Actions';
      const bucket = map.get(groupName) ?? [];
      bucket.push({ item, flatIndex });
      map.set(groupName, bucket);
    });
    return Array.from(map.entries());
  }, [filtered]);

  if (!open || typeof document === 'undefined') return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onOpenChange(false);
    } else if (event.key === 'Tab') {
      const container = dialogRef.current;
      if (!container) return;
      const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !container.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !container.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length === 0 ? 0 : (i + 1) % filtered.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) =>
        filtered.length === 0 ? 0 : (i - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      const target = filtered[activeIndex];
      onOpenChange(false);
      target.onSelect();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onKeyDown={handleKeyDown}
    >
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs animate-ui-fade-in motion-reduce:animate-none"
      />
      <div
        ref={dialogRef}
        className={cn(
          'relative z-10 flex w-full max-w-lg flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-md',
          'animate-ui-pop-in motion-reduce:animate-none',
          className
        )}
      >
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="shrink-0 text-muted-foreground"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="ui-command-list"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <Kbd size="sm">Esc</Kbd>
        </div>

        <div id="ui-command-list" role="listbox" className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>
          ) : (
            grouped.map(([groupName, entries]) => (
              <div key={groupName} className="mb-2 last:mb-0">
                <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {groupName}
                </p>
                {entries.map(({ item, flatIndex }) => {
                  const isActive = flatIndex === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(flatIndex)}
                      onClick={() => {
                        onOpenChange(false);
                        item.onSelect();
                      }}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-accent'
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {item.icon ? (
                          <span className="inline-flex shrink-0 opacity-85" aria-hidden="true">
                            {item.icon}
                          </span>
                        ) : null}
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{item.label}</span>
                          {item.description ? (
                            <span
                              className={cn(
                                'block truncate text-xs',
                                isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'
                              )}
                            >
                              {item.description}
                            </span>
                          ) : null}
                        </span>
                      </span>
                      {item.shortcut?.length ? (
                        <span className="flex shrink-0 items-center gap-1">
                          {item.shortcut.map((key) => (
                            <Kbd
                              key={key}
                              size="sm"
                              className={
                                isActive
                                  ? 'border-primary-foreground/30 bg-primary-foreground/15 text-primary-foreground'
                                  : undefined
                              }
                            >
                              {key}
                            </Kbd>
                          ))}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <Kbd size="sm">↑↓</Kbd> navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <Kbd size="sm">↵</Kbd> run
            </span>
          </span>
          <span>{filtered.length} command{filtered.length === 1 ? '' : 's'}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
