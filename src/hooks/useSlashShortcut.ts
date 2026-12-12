import { useEffect, type RefObject } from 'react';

/** "/" moves focus to the search box, unless the user is typing, a dialog is open or the box is hidden. */
export function useSlashShortcut(inputRef: RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // event.code: the same key types "ฝ" on a Thai keyboard.
      const isSlash = event.key === '/' || (event.code === 'Slash' && !event.shiftKey);
      if (!isSlash || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement;
      if (target.isContentEditable || target.closest('input, textarea, select, [role=dialog]'))
        return;
      const input = inputRef.current;
      if (!input?.checkVisibility()) return;
      event.preventDefault();
      input.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [inputRef]);
}
