import { cva, type VariantProps } from 'class-variance-authority';
import { LoaderCircle } from 'lucide-react';
import { Slot } from 'radix-ui';
import * as React from 'react';
import { cn } from '@/lib/utils';

export const BUTTON_COLORS = [
  'primary',
  'secondary',
  'success',
  'warning',
  'error',
  'info',
] as const;
type ButtonColor = (typeof BUTTON_COLORS)[number];

// Hi-fi "Components · Buttons". Class strings stay literal so Tailwind can see them.
// contained: bg 500 · text 900 · hover bg 400
const CONTAINED: Record<ButtonColor, string> = {
  primary: 'border-primary-500 bg-primary-500 text-primary-900 hover:bg-primary-400',
  secondary: 'border-secondary-500 bg-secondary-500 text-secondary-900 hover:bg-secondary-400',
  success: 'border-success-500 bg-success-500 text-success-900 hover:bg-success-400',
  warning: 'border-warning-500 bg-warning-500 text-warning-900 hover:bg-warning-400',
  error: 'border-error-500 bg-error-500 text-error-900 hover:bg-error-400',
  info: 'border-info-500 bg-info-500 text-info-900 hover:bg-info-400',
};
// outlined: border 600 · text 700 · hover bg 50
const OUTLINED: Record<ButtonColor, string> = {
  primary: 'border-primary-600 text-primary-700 hover:bg-primary-50',
  secondary: 'border-secondary-600 text-secondary-700 hover:bg-secondary-50',
  success: 'border-success-600 text-success-700 hover:bg-success-50',
  warning: 'border-warning-600 text-warning-700 hover:bg-warning-50',
  error: 'border-error-600 text-error-700 hover:bg-error-50',
  info: 'border-info-600 text-info-700 hover:bg-info-50',
};
// text: text 700 · hover bg 50 · no border
const TEXT: Record<ButtonColor, string> = {
  primary: 'text-primary-700 hover:bg-primary-50',
  secondary: 'text-secondary-700 hover:bg-secondary-50',
  success: 'text-success-700 hover:bg-success-50',
  warning: 'text-warning-700 hover:bg-warning-50',
  error: 'text-error-700 hover:bg-error-50',
  info: 'text-info-700 hover:bg-info-50',
};

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border font-bold whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5",
  {
    variants: {
      variant: {
        contained: 'disabled:border-gray-100 disabled:bg-gray-100 disabled:text-gray-500',
        outlined: 'bg-white disabled:border-gray-200 disabled:text-gray-500',
        text: 'border-transparent bg-transparent disabled:text-gray-500',
      },
      color: Object.fromEntries(BUTTON_COLORS.map((color) => [color, ''])) as Record<
        ButtonColor,
        string
      >,
      size: {
        sm: 'h-8 px-3 text-small',
        md: 'h-10 px-4 text-small',
        lg: "h-12 px-6 text-body [&_svg:not([class*='size-'])]:size-5",
      },
      fullWidth: { true: 'w-full' },
    },
    compoundVariants: BUTTON_COLORS.flatMap((color) => [
      { variant: 'contained' as const, color, className: CONTAINED[color] },
      { variant: 'outlined' as const, color, className: OUTLINED[color] },
      { variant: 'text' as const, color, className: TEXT[color] },
    ]),
    defaultVariants: { variant: 'contained', color: 'primary', size: 'md' },
  },
);

type ButtonProps = Omit<React.ComponentProps<'button'>, 'color'> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child (e.g. a Next <Link>) with button styles instead of a <button>. */
    asChild?: boolean;
    /** Icon before the label (18px, 20px on lg). Replaced by the spinner while loading. */
    icon?: React.ReactNode;
    /** Show a spinner and ignore clicks while an action runs (keeps its colour, unlike disabled). */
    loading?: boolean;
  };

function Button({
  className,
  variant,
  color,
  size,
  fullWidth,
  asChild = false,
  loading = false,
  icon,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button';
  return (
    <Component
      data-slot="button"
      className={cn(
        buttonVariants({ variant, color, size, fullWidth }),
        loading && 'pointer-events-none',
        className,
      )}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? undefined : onClick}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? (
            <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden />
          ) : (
            icon
          )}
          {children}
        </>
      )}
    </Component>
  );
}

export { Button, buttonVariants };
