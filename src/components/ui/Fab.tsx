import { Slot } from 'radix-ui';
import * as React from 'react';
import { cn } from '@/lib/utils';

type FabProps = React.ComponentProps<'button'> & {
  icon: React.ReactNode;
  /** false = 56px circle with the label kept for screen readers only (e.g. while scrolling down). */
  extended?: boolean;
  asChild?: boolean;
};

/** Floating "ถาม AI" button (Hi-fi FAB): one per screen, AI only. Placement belongs to the layout. */
function Fab({ className, icon, extended = true, asChild = false, children, ...props }: FabProps) {
  const Component = asChild ? Slot.Root : 'button';
  return (
    <Component
      data-slot="fab"
      className={cn(
        "inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-secondary-500 text-body font-bold whitespace-nowrap text-secondary-900 shadow-fab transition-colors outline-none hover:bg-secondary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5",
        extended ? 'pr-6 pl-4' : 'w-14',
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon}
          <span className={extended ? undefined : 'sr-only'}>{children}</span>
        </>
      )}
    </Component>
  );
}

export { Fab };
