import { useSortable } from '@dnd-kit/sortable';
import { GripVerticalIcon } from 'lucide-react';
import { StockNames } from '@/components/shared/WatchRow';
import type { WatchlistItem } from '@/lib/api/watchlist';
import { cn } from '@/lib/utils';

type SortableStockProps = { item: WatchlistItem; disabled: boolean };

/** One stock while ordering: only the handle drags, so the page still scrolls from the rest of the row. */
export function SortableStock({ item, disabled }: SortableStockProps) {
  const { symbol, name, active } = item;
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: symbol, disabled, attributes: { roleDescription: 'ที่จับสำหรับเรียง' } });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: transform ? `translateY(${transform.y}px)` : undefined, transition }}
      className={cn(
        'flex h-16 items-center bg-card pl-4',
        isDragging && 'relative z-10 bg-primary-50 shadow-card-hover',
      )}
    >
      <div className="min-w-0 flex-1">
        <StockNames ticker={symbol} name={name} muted={!active} />
      </div>
      <button
        type="button"
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        disabled={disabled}
        aria-label={`ย้าย ${symbol}`}
        className="grid size-16 shrink-0 cursor-grab touch-none place-items-center text-primary-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-700 active:cursor-grabbing disabled:cursor-default disabled:text-gray-400"
      >
        <GripVerticalIcon className="size-5.5" aria-hidden />
      </button>
    </li>
  );
}
