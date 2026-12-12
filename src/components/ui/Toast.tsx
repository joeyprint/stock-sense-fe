'use client';

import { Toast as ToastPrimitive } from 'radix-ui';
import { useSyncExternalStore, type ReactNode } from 'react';

type ToastOptions = {
  /** One action, e.g. { label: 'เลิกทำ', onClick: undo }. */
  action?: { label: string; onClick: () => void };
  /** Milliseconds. Default 4000, or 6000 with an action. */
  duration?: number;
  icon?: ReactNode;
};
type ToastItem = ToastOptions & { id: number; message: string };

// Hi-fi "Docs · Toast": gray-800 box, white 14px text, action primary-200 bold.
export const TOAST_FRAME =
  'flex items-center gap-3 rounded-lg bg-gray-800 py-3 pr-3 pl-4 text-small text-white shadow-toast [&_svg]:size-4.5 [&_svg]:shrink-0';
export const TOAST_ACTION =
  'shrink-0 cursor-pointer rounded-md px-1 font-bold text-primary-200 outline-none hover:text-primary-100 focus-visible:outline-2 focus-visible:outline-primary-200';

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
  current = { ...options, message, id: ++nextId };
  emit();
}

function dismiss(id: number) {
  if (current?.id !== id) return;
  current = null;
  emit();
}

/** Mount once in the root layout. Radix pauses the timer on hover and keyboard focus. */
export function Toaster() {
  const item = useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
  return (
    <ToastPrimitive.Provider label="การแจ้งเตือน" swipeDirection="down">
      {item && (
        <ToastPrimitive.Root
          // New id = new Root, so the timer restarts when a toast replaces another.
          key={item.id}
          type="background"
          duration={item.duration ?? (item.action ? 6000 : 4000)}
          onOpenChange={(open) => !open && dismiss(item.id)}
          className={TOAST_FRAME}
        >
          {item.icon}
          <ToastPrimitive.Description>{item.message}</ToastPrimitive.Description>
          {item.action && (
            <ToastPrimitive.Action
              altText={item.action.label}
              onClick={item.action.onClick}
              className={TOAST_ACTION}
            >
              {item.action.label}
            </ToastPrimitive.Action>
          )}
        </ToastPrimitive.Root>
      )}
      {/* shortcut: --tab-bar-height is set by the app layout (F1.7); until then 16px from the bottom. */}
      <ToastPrimitive.Viewport className="fixed inset-x-0 bottom-[calc(var(--tab-bar-height,0px)+1rem)] z-50 flex flex-col items-center px-4 outline-none lg:bottom-8" />
    </ToastPrimitive.Provider>
  );
}
