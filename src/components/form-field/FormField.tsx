import * as React from 'react';
import { cn } from '../../utils/cn';
import { Label } from '../label';

export interface FormFieldRenderProps {
  id: string;
  'aria-invalid'?: true;
  'aria-describedby'?: string;
}

export interface FormFieldProps {
  /** Label text displayed above the form control. */
  label: React.ReactNode;
  /** Optional explicit control id; auto-generated when omitted. */
  htmlFor?: string;
  /** Helper text displayed below the control when there is no error. */
  helperText?: React.ReactNode;
  /** Error message displayed below the control; sets aria-invalid on the child. */
  error?: React.ReactNode;
  /** Marks the field label with a required indicator. */
  required?: boolean;
  /** Custom wrapper classes. */
  className?: string;
  /** Either a single React element (auto-wired with id/aria props) or a render function. */
  children: React.ReactElement<FormFieldRenderProps> | ((props: FormFieldRenderProps) => React.ReactNode);
}

export function FormField({
  label,
  htmlFor,
  helperText,
  error,
  required = false,
  className,
  children,
}: FormFieldProps) {
  const generatedId = React.useId();
  const fieldId = htmlFor ?? generatedId;
  const messageId = `${fieldId}-message`;
  const hasMessage = Boolean(error || helperText);

  const controlProps: FormFieldRenderProps = {
    id: fieldId,
    ...(error ? { 'aria-invalid': true } : {}),
    ...(hasMessage ? { 'aria-describedby': messageId } : {}),
  };

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={fieldId} required={required}>
        {label}
      </Label>
      {typeof children === 'function' ? children(controlProps) : React.cloneElement(children, controlProps)}
      {error ? (
        <p id={messageId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : helperText ? (
        <p id={messageId} className="text-xs text-muted-foreground">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
