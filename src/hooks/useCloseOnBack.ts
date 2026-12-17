import { useEffect, useEffectEvent, useRef } from 'react';

const KEY = 'stocksenseLayer';
let lastEntry = 0;

/**
 * Close an open pop-up on browser back or forward, so it doesn't stay over another page.
 * With `ownEntry`, opening also adds a history entry for back to use up, so back closes only the
 * pop-up and stays on the page; closing it any other way (✕, Esc, a button) takes that entry off again.
 */
export function useCloseOnBack(open: boolean, onClose: () => void, { ownEntry = false } = {}) {
  const close = useEffectEvent(onClose);
  // A ref, not effect state: React's dev double-run of effects must not add or remove a second entry.
  const entry = useRef<number | null>(null);

  useEffect(() => {
    if (!open || !ownEntry || entry.current !== null) return;
    entry.current = ++lastEntry;
    // Next keeps its router state in history.state: keep it, and mark the entry as ours.
    window.history.pushState({ ...window.history.state, [KEY]: entry.current }, '');
  }, [open, ownEntry]);

  useEffect(() => {
    if (open || entry.current === null) return;
    const ours = entry.current;
    entry.current = null;
    if (window.history.state?.[KEY] === ours) window.history.back();
  }, [open]);

  // One listener for as long as it is open: Next re-renders during popstate before our turn, and a
  // listener swapped at that moment never runs. (capture doesn't help: Chrome ignores it on window.)
  useEffect(() => {
    if (!open) return;
    const handleBack = () => {
      // Still on our entry: back closed a pop-up opened over this one (a picker over full screen).
      if (entry.current !== null && window.history.state?.[KEY] === entry.current) return;
      // Back used our entry up: nothing to take off.
      entry.current = null;
      close();
    };
    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, [open]);
}
