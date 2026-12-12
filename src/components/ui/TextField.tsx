import { useId, type ComponentProps, type ReactNode } from 'react';
import { FIELD_CONTROL, Field } from './Field';

type TextFieldProps = Omit<ComponentProps<'input'>, 'prefix'> & {
  /** Always shown above the field (never use the placeholder as the label). */
  label: string;
  helper?: string;
  /** Replaces the helper and marks the field invalid. Say how to fix it. */
  error?: string;
  prefixIcon?: ReactNode;
  /** Unit after the value, e.g. "หุ้น" or "USD". */
  suffix?: ReactNode;
};

function TextField({
  label,
  helper,
  error,
  prefixIcon,
  suffix,
  id,
  className,
  disabled,
  ...props
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  return (
    <Field
      inputId={inputId}
      messageId={messageId}
      label={label}
      helper={helper}
      error={error}
      disabled={disabled}
      className={className}
    >
      {prefixIcon}
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || helper ? messageId : undefined}
        className={FIELD_CONTROL}
        {...props}
      />
      {suffix && <span className="text-cap font-bold">{suffix}</span>}
    </Field>
  );
}

export { TextField, type TextFieldProps };
