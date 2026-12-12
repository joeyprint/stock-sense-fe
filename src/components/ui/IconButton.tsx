import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

// Hi-fi "Docs · Icon button & FAB": 48×48, icon 22px, radius 12, icon primary-800.
const iconButtonVariants = cva(
  "inline-flex size-12 shrink-0 items-center justify-center rounded-lg transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 disabled:pointer-events-none disabled:bg-transparent disabled:text-gray-400 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5.5",
  {
    variants: {
      variant: {
        ghost: 'text-primary-800 hover:bg-primary-50',
        tonal: 'bg-primary-50 text-primary-800 hover:bg-primary-100',
        danger: 'text-error-700 hover:bg-error-50',
      },
      // Toggle (e.g. the Watchlist star): on = apricot soft fill, off = lighter icon.
      pressed: {
        true: 'bg-secondary-50 text-secondary-500 hover:bg-secondary-100',
        false: 'text-primary-600',
      },
    },
    defaultVariants: { variant: 'ghost' },
  },
);

type IconButtonProps = Omit<React.ComponentProps<'button'>, 'children'> &
  VariantProps<typeof iconButtonVariants> & {
    icon: React.ReactNode;
    /** What the button does, read by screen readers (required: there is no visible text). */
    label: string;
  };

function IconButton({ className, variant, pressed, icon, label, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      data-slot="icon-button"
      aria-label={label}
      aria-pressed={pressed ?? undefined}
      className={cn(iconButtonVariants({ variant, pressed }), className)}
      {...props}
    >
      {icon}
    </button>
  );
}

export { IconButton, iconButtonVariants };
