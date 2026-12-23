import * as React from 'react';
import { cn } from '../../utils/cn';

export type TabsVariant = 'underline' | 'pill';

interface TabsContextValue {
  activeValue: string;
  setActiveValue: (value: string) => void;
  variant: TabsVariant;
  baseId: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = React.useContext(TabsContext);
  if (!ctx) {
    throw new Error('Tabs subcomponents must be rendered inside <Tabs>.');
  }
  return ctx;
}

export interface TabsProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
}

/**
 * Accessible tabbed interface with controlled/uncontrolled state and arrow-key navigation.
 */
export function Tabs({
  className,
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  variant = 'pill',
  children,
  ...props
}: TabsProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const baseId = React.useId();
  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;

  const setActiveValue = React.useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolledValue(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );

  const contextValue = React.useMemo(
    () => ({ activeValue, setActiveValue, variant, baseId }),
    [activeValue, setActiveValue, variant, baseId]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export const TabsList = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, onKeyDown, ...props }, ref) => {
  const { variant } = useTabsContext();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (keys.includes(event.key)) {
      const triggers = Array.from(
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
      );
      if (triggers.length > 0) {
        const currentIndex = triggers.findIndex((el) => el === document.activeElement);
        let nextIndex = 0;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % triggers.length;
        else if (event.key === 'ArrowLeft')
          nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = triggers.length - 1;

        event.preventDefault();
        triggers[nextIndex]?.focus();
        triggers[nextIndex]?.click();
      }
    }
    onKeyDown?.(event);
  };

  return (
    <div
      ref={ref}
      role="tablist"
      onKeyDown={handleKeyDown}
      className={cn(
        'inline-flex items-center',
        variant === 'pill'
          ? 'gap-1 rounded-lg bg-secondary p-1'
          : 'w-full gap-5 border-b border-border',
        className
      )}
      {...props}
    />
  );
});
TabsList.displayName = 'TabsList';

export interface TabsTriggerProps extends React.ComponentPropsWithoutRef<'button'> {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, onClick, type = 'button', ...props }, ref) => {
    const { activeValue, setActiveValue, variant, baseId } = useTabsContext();
    const isSelected = activeValue === value;

    return (
      <button
        ref={ref}
        type={type}
        role="tab"
        id={`${baseId}-tab-${value}`}
        aria-selected={isSelected}
        aria-controls={`${baseId}-panel-${value}`}
        tabIndex={isSelected ? 0 : -1}
        onClick={(event) => {
          setActiveValue(value);
          onClick?.(event);
        }}
        className={cn(
          'inline-flex cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium transition-all',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
          'disabled:pointer-events-none disabled:opacity-50',
          variant === 'pill'
            ? cn(
                'rounded-md px-3 py-1.5',
                isSelected
                  ? 'bg-card text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )
            : cn(
                '-mb-px border-b-2 pb-2.5 pt-1',
                isSelected
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              ),
          className
        )}
        {...props}
      />
    );
  }
);
TabsTrigger.displayName = 'TabsTrigger';

export interface TabsContentProps extends React.ComponentPropsWithoutRef<'div'> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const { activeValue, baseId } = useTabsContext();
    if (activeValue !== value) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${baseId}-panel-${value}`}
        aria-labelledby={`${baseId}-tab-${value}`}
        tabIndex={0}
        className={cn(
          'mt-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md',
          className
        )}
        {...props}
      />
    );
  }
);
TabsContent.displayName = 'TabsContent';
