import { cva, type VariantProps } from 'class-variance-authority';

export const progressBarVariants = cva('h-full rounded-full transition-all duration-300 motion-reduce:transition-none', {
  variants: {
    variant: {
      primary: 'bg-primary',
      success: 'bg-success',
      warning: 'bg-warning',
      danger: 'bg-danger',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
});

export type ProgressBarVariants = VariantProps<typeof progressBarVariants>;
