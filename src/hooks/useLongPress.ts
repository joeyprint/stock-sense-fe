import { useRef, type MouseEvent, type PointerEvent } from 'react';

/**
 * Handlers that run `onLongPress` when a finger rests on the element for half a second. Scrolling or
 * swiping stops it: the browser cancels the pointer then. Touch only, so a mouse keeps its right-click menu.
 */
export function useLongPress(onLongPress: () => void) {
  const timerRef = useRef<number | undefined>(undefined);
  const cancel = () => {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
  };
  return {
    onPointerDown: ({ pointerType, isPrimary }: PointerEvent) => {
      cancel(); // a second finger: zooming, not pressing
      if (pointerType === 'touch' && isPrimary) {
        timerRef.current = window.setTimeout(onLongPress, 500);
      }
    },
    onPointerUp: cancel,
    onPointerCancel: cancel,
    // Android opens the link's menu at about the same moment.
    onContextMenu: (event: MouseEvent) => timerRef.current && event.preventDefault(),
  };
}
