import type { ReactNode } from 'react';

type SwipeToRemoveProps = {
  symbol: string;
  onRemove: () => void;
  children: ReactNode;
};

/**
 * Swipe a row left to uncover its remove button. It is a plain sideways scroll that snaps, so the
 * browser tells it apart from scrolling the page, and Tab reaches the button without swiping.
 */
export function SwipeToRemove({ symbol, onRemove, children }: SwipeToRemoveProps) {
  return (
    <div className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain">
      <div className="w-full shrink-0 snap-start">{children}</div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`ลบ ${symbol} ออกจาก Watchlist`}
        className="w-20 shrink-0 cursor-pointer snap-end bg-error-500 text-small font-bold text-error-900 hover:bg-error-400 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-error-900"
      >
        ลบ
      </button>
    </div>
  );
}
