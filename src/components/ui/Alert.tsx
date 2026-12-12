import { cva, type VariantProps } from 'class-variance-authority';
import { CheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const ALERT_SEVERITIES = ['success', 'warning', 'error', 'info'] as const;
type AlertSeverity = (typeof ALERT_SEVERITIES)[number];

// Hi-fi "Docs · Alert". Class strings stay literal so Tailwind can see them.
// soft: bg 50 · border 100 · text 800
const SOFT: Record<AlertSeverity, string> = {
  success: 'border-success-100 bg-success-50 text-success-800',
  warning: 'border-warning-100 bg-warning-50 text-warning-800',
  error: 'border-error-100 bg-error-50 text-error-800',
  info: 'border-info-100 bg-info-50 text-info-800',
};
// filled: bg 500 · text 900 (for very important messages)
const FILLED: Record<AlertSeverity, string> = {
  success: 'border-success-500 bg-success-500 text-success-900',
  warning: 'border-warning-500 bg-warning-500 text-warning-900',
  error: 'border-error-500 bg-error-500 text-error-900',
  info: 'border-info-500 bg-info-500 text-info-900',
};
// outlined: white bg · border 600 · text 800 (on coloured backgrounds)
const OUTLINED: Record<AlertSeverity, string> = {
  success: 'border-success-600 bg-white text-success-800',
  warning: 'border-warning-600 bg-white text-warning-800',
  error: 'border-error-600 bg-white text-error-800',
  info: 'border-info-600 bg-white text-info-800',
};

const ICONS: Record<AlertSeverity, ReactNode> = {
  success: <CheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <TriangleAlertIcon aria-hidden />,
  info: <InfoIcon aria-hidden />,
};

const alertVariants = cva(
  'flex items-start gap-3 rounded-lg border px-4 py-3 text-small [&_svg]:size-4.5 [&_svg]:shrink-0',
  {
    variants: {
      severity: { success: '', warning: '', error: '', info: '' },
      variant: { soft: '', filled: '', outlined: '' },
    },
    compoundVariants: ALERT_SEVERITIES.flatMap((severity) => [
      { severity, variant: 'soft' as const, className: SOFT[severity] },
      { severity, variant: 'filled' as const, className: FILLED[severity] },
      { severity, variant: 'outlined' as const, className: OUTLINED[severity] },
    ]),
    defaultVariants: { severity: 'info', variant: 'soft' },
  },
);

type AlertProps = VariantProps<typeof alertVariants> & {
  title?: string;
  /** Details, 1–2 lines: what happened and what to do next. */
  children?: ReactNode;
  /** One text button, e.g. "ลองใหม่". */
  action?: ReactNode;
  /** Shows the close button when given. */
  onClose?: () => void;
  className?: string;
};

/** In-page message the user should know about without stopping. For a finished action use Toast. */
function Alert({ severity, variant, title, children, action, onClose, className }: AlertProps) {
  const level = severity ?? 'info';
  return (
    // Only errors interrupt the screen reader; everything else is announced politely.
    <div
      role={level === 'error' ? 'alert' : 'status'}
      className={cn(alertVariants({ severity, variant }), className)}
    >
      <span className="mt-0.5">{ICONS[level]}</span>
      <div className="min-w-0 flex-1">
        {title && <p className="font-bold">{title}</p>}
        {children && <div>{children}</div>}
      </div>
      {action && <div className="shrink-0 self-center">{action}</div>}
      {onClose && (
        <button
          type="button"
          aria-label="ปิดข้อความ"
          onClick={onClose}
          className="-m-1 shrink-0 cursor-pointer rounded-md p-1 opacity-70 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-primary-700"
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}

export { Alert, type AlertProps };
