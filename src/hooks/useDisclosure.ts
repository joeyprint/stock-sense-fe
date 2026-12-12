import { useCallback, useState } from 'react';

/** Open/closed state of a pop-up, panel or list. Standard for the app: use it instead of useState(false). */
export function useDisclosure(initiallyOpen = false) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  /** onOpenChange is for Radix parts, which report the next state. */
  return { isOpen, open, close, onOpenChange: setIsOpen };
}
