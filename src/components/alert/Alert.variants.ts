import { cva, type VariantProps } from 'class-variance-authority';

export const alertVariants = cva(
  'relative flex w-full flex-col gap-1 rounded-lg border px-4 py-3 text-sm',
  {
    variants: {
      variant: {
        info: 'border-info-border bg-info-subtle text-info-subtle-foreground',
        success: 'border-success-border bg-success-subtle text-success-subtle-foreground',
        warning: 'border-warning-border bg-warning-subtle text-warning-subtle-foreground',
        danger: 'border-danger-border bg-danger-subtle text-danger-subtle-foreground',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

export type AlertVariants = VariantProps<typeof alertVariants>;
