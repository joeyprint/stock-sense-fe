import { TriangleAlertIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Hi-fi "Docs · Text field": 48 tall, radius 12, 1px line; focus = 2px primary-500 + 4px primary-100 glow.
// inset-ring adds the second pixel without moving the content.
export const FIELD_FRAME =
  'flex h-12 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-primary-700 transition-shadow focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-100 focus-within:inset-ring focus-within:inset-ring-primary-500 [&_svg]:size-4.5 [&_svg]:shrink-0';
export const FIELD_ERROR =
  'border-error-600 inset-ring inset-ring-error-600 focus-within:border-error-600 focus-within:inset-ring-error-600 focus-within:ring-error-50';
export const FIELD_DISABLED = 'bg-gray-50 text-gray-500';
export const FIELD_CONTROL =
  'h-full min-w-0 flex-1 bg-transparent text-body text-foreground outline-none placeholder:text-gray-500 disabled:cursor-not-allowed disabled:text-gray-500';

type FieldProps = {
  inputId: string;
  messageId: string;
  label: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label above, framed control, helper or error below. TextField and SelectField build on it. */
export function Field({
  inputId,
  messageId,
  label,
  helper,
  error,
  disabled,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={inputId} className={cn('text-small font-bold', disabled && 'text-gray-500')}>
        {label}
      </label>
      <div className={cn(FIELD_FRAME, error && FIELD_ERROR, disabled && FIELD_DISABLED)}>
        {children}
      </div>
      {error ? (
        <p id={messageId} className="flex items-center gap-1 text-cap text-error-700">
          <TriangleAlertIcon className="size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : (
        helper && (
          <p id={messageId} className="text-cap text-muted-foreground">
            {helper}
          </p>
        )
      )}
    </div>
  );
}
