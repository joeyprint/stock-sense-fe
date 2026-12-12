import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';
import { cn } from '@/lib/utils';

// Hi-fi "Docs · Card": white, radius 16, 1px line, thin shadow.
const cardVariants = cva('block rounded-xl text-card-foreground', {
  variants: {
    variant: {
      default: 'border border-border bg-card shadow-card',
      tonal: 'bg-primary-50',
      outlined: 'border border-border bg-card',
    },
    interactive: {
      true: 'transition-shadow hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 motion-reduce:transition-none',
    },
    padding: { m: 'p-4', l: 'p-6' },
  },
  defaultVariants: { variant: 'default', padding: 'm' },
});

type CardProps = React.ComponentProps<'div'> &
  Omit<VariantProps<typeof cardVariants>, 'interactive'> & {
    /** Hover and focus styles. Use with asChild and one <Link>: no buttons or links inside. */
    interactive?: boolean;
    /** Render the child (a <Link>, a <section>) with card styles instead of a <div>. */
    asChild?: boolean;
  };

function Card({ className, variant, interactive, padding, asChild, ...props }: CardProps) {
  const Component = asChild ? Slot.Root : 'div';
  return (
    <Component
      data-slot="card"
      className={cn(cardVariants({ variant, interactive, padding }), className)}
      {...props}
    />
  );
}

export { Card };
