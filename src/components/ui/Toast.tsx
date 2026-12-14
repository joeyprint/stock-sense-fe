'use client';

import { Toast as ToastPrimitive } from 'radix-ui';
import { useSyncExternalStore, type ReactNode } from 'react';

type ToastOptions = {
  /** One action, e.g. { label: 'เลิกทำ', onClick: undo }. */
  action?: { label: string; onClick: () => void };
  /** Milliseconds. Default 4000, or 6000 with an action. */
  duration?: number;
  icon?: ReactNode;
  /** The toast is gone and its action can't be used any more: it timed out, was closed or was replaced. */
  onClose?: () => void;
};
type ToastItem = ToastOptions & { id: number; message: string };

// Hi-fi "Docs · Toast": gray-800 box, white 14px text, action primary-200 bold.
export const TOAST_FRAME =
  'flex items-center gap-3 rounded-lg bg-gray-800 py-3 pr-3 pl-4 text-small text-white shadow-toast [&_svg]:size-4.5 [&_svg]:shrink-0';
export const TOAST_ACTION =
  'tap-target shrink-0 cursor-pointer rounded-md px-1 font-bold text-primary-200 hover:text-primary-100 focus-visible:outline-2 focus-visible:outline-primary-200';

// One toast at a time: a new one replaces the old (Hi-fi). Module store so toast() works anywhere.
let current: ToastItem | null = null;
let nextId = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Show a short result of what the user just did. Not for errors they must fix (use Alert). */
export function toast(message: string, options: ToastOptions = {}) {
  const replaced = current;
  current = { ...options, message, id: ++nextId };
  emit();
  replaced?.onClose?.();
}

function dismiss({ id, onClose }: ToastItem) {
  if (current?.id !== id) return;
  current = null;
  emit();
  onClose?.();
}

/** Ends the toast on screen now, as if its time were up. */
export function closeToast() {
  if (current) dismiss(current);
}

function runAction({ action }: ToastItem) {
  // Cleared first, so closing afterwards does not call onClose.
  current = null;
  emit();
  action?.onClick();
}

/** Mount once in the root layout. Radix pauses the timer on hover and keyboard focus. */
export function Toaster() {
  const item = useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
  return (
    <ToastPrimitive.Provider
      // Radix pauses every timer while its toast is touched, and stays paused when that toast
      // disappears under the pointer: the next one would never close. A new provider starts fresh.
      key={item?.id}
      label="การแจ้งเตือน"
      swipeDirection="down"
    >
      {item && (
        <ToastPrimitive.Root
          type="background"
          duration={item.duration ?? (item.action ? 6000 : 4000)}
          onOpenChange={(open) => !open && dismiss(item)}
          className={TOAST_FRAME}
        >
          {item.icon}
          <ToastPrimitive.Description>{item.message}</ToastPrimitive.Description>
          {item.action && (
            <ToastPrimitive.Action
              altText={item.action.label}
              onClick={() => runAction(item)}
              className={TOAST_ACTION}
            >
              {item.action.label}
            </ToastPrimitive.Action>
          )}
        </ToastPrimitive.Root>
      )}
      <ToastPrimitive.Viewport className="fixed inset-x-0 bottom-[calc(var(--tab-bar-height)+1rem)] z-50 flex flex-col items-center px-4 outline-none xl:bottom-8" />
    </ToastPrimitive.Provider>
  );
}
