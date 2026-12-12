import { useEffect, useEffectEvent } from 'react';

/** Close an open pop-up on browser back or forward, so it doesn't stay over another page. */
export function useCloseOnBack(open: boolean, onClose: () => void) {
  // One listener for as long as it is open: Next re-renders during popstate before our turn, and a
  // listener swapped at that moment never runs. (capture doesn't help: Chrome ignores it on window.)
  const close = useEffectEvent(onClose);
  useEffect(() => {
    if (!open) return;
    const handleBack = () => close();
    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, [open]);
}
