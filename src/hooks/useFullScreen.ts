import { useDisclosure } from './useDisclosure';

/**
 * useDisclosure for something that fills the screen, where back should close it and stay on the page.
 * Opening adds a history entry for back to use up. Pair with useCloseOnBack (Sheet has it), which
 * calls `close` on back.
 */
export function useFullScreen() {
  const { isOpen, open, close } = useDisclosure();
  return {
    isOpen,
    open: () => {
      window.history.pushState({ isFullScreen: true }, '');
      open();
    },
    /** Closed by a button or Esc: goes back over our entry first, which calls this again to close. */
    close: () => {
      if (window.history.state?.isFullScreen) window.history.back();
      else close();
    },
  };
}
