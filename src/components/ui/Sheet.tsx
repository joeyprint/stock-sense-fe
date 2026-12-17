'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { XIcon } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useRef, type ReactNode, type RefObject } from 'react';
import { useCloseOnBack } from '@/hooks/useCloseOnBack';
import { cn } from '@/lib/utils';
import { IconButton } from './IconButton';

// Hi-fi "Docs · Bottom sheet & Modal". `auto` is the sheet with `md:` overrides, so CSS picks the
// look and nothing depends on the screen size in JS. inset + m-auto centres without a transform,
// which the open/close animation needs for itself.
const sheetVariants = cva(
  'fixed z-40 flex flex-col bg-white text-foreground shadow-sheet outline-none motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=open]:animate-in',
  {
    variants: {
      variant: {
        auto: 'inset-x-0 bottom-0 max-h-[90dvh] rounded-t-2xl duration-250 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom md:inset-0 md:m-auto md:h-fit md:w-140 md:max-w-[calc(100%-2rem)] md:rounded-xl md:duration-200 md:data-[state=closed]:fade-out-0 md:data-[state=closed]:slide-out-to-bottom-0 md:data-[state=closed]:zoom-out-95 md:data-[state=open]:fade-in-0 md:data-[state=open]:slide-in-from-bottom-0 md:data-[state=open]:zoom-in-95',
        sheet:
          'inset-x-0 bottom-0 max-h-[90dvh] rounded-t-2xl duration-250 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
        modal:
          'inset-0 m-auto h-fit max-h-[90dvh] w-140 max-w-[calc(100%-2rem)] rounded-xl duration-200 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
        // Not the Fullscreen API: iPhones do not have it.
        full: 'inset-0 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] duration-250 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
      },
    },
    defaultVariants: { variant: 'auto' },
  },
);

type SheetProps = VariantProps<typeof sheetVariants> & {
  open: boolean;
  /** Also its accessible name. */
  title: ReactNode;
  /** Small line under the title. */
  description?: ReactNode;
  /** Controls at the end of the header, before the close button (after the title with `full`). */
  actions?: ReactNode;
  onClose: () => void;
  /** false: a tap on the scrim does nothing (half-filled forms). Esc and the close button still work. */
  dismissible?: boolean;
  /** Focused on open instead of the close button, e.g. a search box. Don't use autoFocus: focus would not return on close. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /**
   * true: opening adds a history entry, so browser back closes only the sheet and stays on the page.
   * false when something inside navigates as it closes (a search result): the entry would race the new page.
   */
  backClosesOnly?: boolean;
  className?: string;
  children: ReactNode;
};

/** Pop-up for a short task: bottom sheet on phones, 560px modal from tablet up. Keep it mounted and toggle `open`. */
export function Sheet({
  open,
  title,
  description,
  actions,
  onClose,
  variant = 'auto',
  dismissible = true,
  initialFocusRef,
  backClosesOnly = true,
  className,
  children,
}: SheetProps) {
  // Radix returns focus only to its own Trigger; we open from anywhere, so remember who had it.
  // shortcut: Safari doesn't focus a clicked button, so focus falls back to the page there; pass the opener in if that matters.
  const openerRef = useRef<HTMLElement | null>(null);
  useCloseOnBack(open, onClose, { ownEntry: backClosesOnly });
  const closeButton = (
    <Dialog.Close asChild>
      <IconButton icon={<XIcon />} label="ปิด" variant={variant === 'full' ? 'ghost' : 'tonal'} />
    </Dialog.Close>
  );
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-gray-900/40 duration-250 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          aria-modal
          className={cn(sheetVariants({ variant }), className)}
          onOpenAutoFocus={(event) => {
            openerRef.current = document.activeElement as HTMLElement | null;
            if (!initialFocusRef?.current) return;
            event.preventDefault();
            initialFocusRef.current.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}
          onInteractOutside={(event) => !dismissible && event.preventDefault()}
        >
          {(variant === 'auto' || variant === 'sheet') && (
            <div
              aria-hidden
              className={cn(
                'mx-auto mt-2 h-1 w-8 shrink-0 rounded-full bg-gray-300',
                variant === 'auto' && 'md:hidden',
              )}
            />
          )}
          {/* J8: full screen closes from the left, like leaving a page, with a line under the header. */}
          <header
            className={cn(
              'flex shrink-0 items-center gap-3 p-4 pb-2',
              variant === 'full' && 'gap-2 border-b border-border px-1 py-1',
            )}
          >
            {variant === 'full' && closeButton}
            <div className="min-w-0 flex-1">
              <Dialog.Title className="text-h3">{title}</Dialog.Title>
              {description && <div className="text-cap text-muted-foreground">{description}</div>}
            </div>
            {actions}
            {variant !== 'full' && closeButton}
          </header>
          <div
            className={cn(
              'min-h-0 overflow-y-auto overscroll-contain px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]',
              variant === 'full' && 'flex-1 px-1 pt-0 pb-[env(safe-area-inset-bottom)]',
            )}
          >
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
