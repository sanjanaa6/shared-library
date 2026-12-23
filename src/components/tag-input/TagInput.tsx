import * as React from 'react';
import { cn } from '../../utils/cn';

export interface TagInputProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'onChange'> {
  /** Controlled array of tags. */
  value?: string[];
  /** Initial tags when uncontrolled. */
  defaultValue?: string[];
  /** Fired whenever tags are added or removed. */
  onChange?: (tags: string[]) => void;
  /** Input placeholder shown when no tags are present. */
  placeholder?: string;
  /** Maximum allowed number of tags. */
  maxTags?: number;
  /** Disables adding and removing tags. */
  disabled?: boolean;
  /** Applies invalid styling. */
  isInvalid?: boolean;
  /** Input element id for associating with a Label/FormField. */
  id?: string;
}

/**
 * Interactive multi-value chip input.
 * Press Enter or comma to add a tag, Backspace on an empty input to pop the last tag.
 */
export const TagInput = React.forwardRef<HTMLDivElement, TagInputProps>(
  (
    {
      className,
      value: controlledValue,
      defaultValue = [],
      onChange,
      placeholder = 'Type and press Enter...',
      maxTags,
      disabled = false,
      isInvalid = false,
      id,
      ...props
    },
    ref
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = React.useState<string[]>(defaultValue);
    const [draft, setDraft] = React.useState('');
    const inputRef = React.useRef<HTMLInputElement>(null);

    const isControlled = controlledValue !== undefined;
    const tags = isControlled ? controlledValue : uncontrolledValue;
    const atLimit = maxTags !== undefined && tags.length >= maxTags;

    const commitTags = (next: string[]) => {
      if (!isControlled) setUncontrolledValue(next);
      onChange?.(next);
    };

    const addTag = (raw: string) => {
      const cleaned = raw.trim();
      if (!cleaned || disabled || atLimit) return;
      const exists = tags.some((t) => t.toLowerCase() === cleaned.toLowerCase());
      if (exists) {
        setDraft('');
        return;
      }
      commitTags([...tags, cleaned]);
      setDraft('');
    };

    const removeTag = (index: number) => {
      if (disabled) return;
      commitTags(tags.filter((_, i) => i !== index));
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' || event.key === ',') {
        event.preventDefault();
        addTag(draft);
      } else if (event.key === 'Backspace' && draft === '' && tags.length > 0) {
        removeTag(tags.length - 1);
      }
    };

    return (
      <div
        ref={ref}
        onClick={() => inputRef.current?.focus()}
        className={cn(
          'flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 shadow-xs transition-colors',
          'focus-within:ring-2 focus-within:ring-offset-1 focus-within:ring-offset-background',
          isInvalid
            ? 'border-danger focus-within:ring-danger'
            : 'border-input focus-within:ring-ring',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
        {...props}
      >
        {tags.map((tag, index) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
          >
            {tag}
            <button
              type="button"
              disabled={disabled}
              aria-label={`Remove ${tag}`}
              onClick={(event) => {
                event.stopPropagation();
                removeTag(index);
              }}
              className="ml-0.5 inline-flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground disabled:pointer-events-none"
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          id={id}
          type="text"
          value={draft}
          disabled={disabled || atLimit}
          aria-invalid={isInvalid || undefined}
          placeholder={atLimit ? `Max ${maxTags} tags reached` : tags.length === 0 ? placeholder : ''}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => addTag(draft)}
          className="min-w-28 flex-1 bg-transparent py-0.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed"
        />
      </div>
    );
  }
);

TagInput.displayName = 'TagInput';
