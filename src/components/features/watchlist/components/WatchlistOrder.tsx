import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useState } from 'react';
import type { WatchlistItem } from '@/lib/api/watchlist';
import { SortableStock } from './SortableStock';

const upAndDownOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 });

type WatchlistOrderProps = {
  items: WatchlistItem[];
  /** Until every stock is loaded: the API only takes the order of the whole list. */
  disabled: boolean;
  /** Call `onFailed` when the order was not saved, to go back to the one in `items`. */
  onReorder: (symbols: string[], onFailed: () => void) => void;
};

/** The Watchlist as rows to drag, or to move with the arrow keys. Every drop is saved. */
export function WatchlistOrder({ items, disabled, onReorder }: WatchlistOrderProps) {
  // The order dropped last. Empty: as in `items`.
  const [order, setOrder] = useState<string[]>([]);
  const rank = ({ symbol }: WatchlistItem) =>
    order.includes(symbol) ? order.indexOf(symbol) : order.length;
  const sorted = [...items].sort((left, right) => rank(left) - rank(right));
  const symbols = sorted.map(({ symbol }) => symbol);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const next = arrayMove(
      symbols,
      symbols.indexOf(String(active.id)),
      symbols.indexOf(String(over.id)),
    );
    setOrder(next);
    onReorder(next, () => setOrder([]));
  };

  const place = (id: string | number) =>
    `อันดับ ${symbols.indexOf(String(id)) + 1} จาก ${symbols.length}`;
  const announcements: Announcements = {
    onDragStart: ({ active }) => `หยิบ ${active.id} แล้ว อยู่${place(active.id)}`,
    onDragOver: ({ active, over }) => (over ? `${active.id} ย้ายไป${place(over.id)}` : undefined),
    onDragEnd: ({ active, over }) => (over ? `วาง ${active.id} ที่${place(over.id)}` : undefined),
    onDragCancel: ({ active }) => `ยกเลิก ${active.id} กลับไปที่เดิม`,
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[upAndDownOnly]}
      onDragEnd={handleDragEnd}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable: 'กด Space เพื่อหยิบ ใช้ลูกศรขึ้นลงเพื่อย้าย กด Space อีกครั้งเพื่อวาง หรือ Esc เพื่อยกเลิก',
        },
      }}
    >
      <SortableContext items={symbols} strategy={verticalListSortingStrategy}>
        <ul aria-label="เรียงลำดับหุ้น" className="divide-y divide-primary-100">
          {sorted.map((item) => (
            <SortableStock key={item.symbol} item={item} disabled={disabled} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
