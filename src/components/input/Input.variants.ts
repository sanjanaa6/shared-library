import { cva, type VariantProps } from 'class-variance-authority';

export const inputVariants = cva(
  [
    'flex w-full rounded-md border bg-background text-foreground shadow-xs',
    'transition-colors placeholder:text-muted-foreground',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'read-only:bg-muted',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 px-2.5 text-xs',
        md: 'h-10 px-3 text-sm',
        lg: 'h-11 px-4 text-base',
      },
      isInvalid: {
        true: 'border-danger focus-visible:ring-danger',
        false: 'border-input aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger',
      },
    },
    defaultVariants: {
      size: 'md',
      isInvalid: false,
    },
  }
);

export type InputVariants = VariantProps<typeof inputVariants>;
