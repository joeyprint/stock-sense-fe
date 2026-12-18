import { WatchRow } from '@/components/shared/WatchRow';
import { useLongPress } from '@/hooks/useLongPress';
import type { WatchlistItem } from '@/lib/api/watchlist';
import { SwipeToRemove } from './SwipeToRemove';

// Five-minute closes 09:30–16:00 New York: today's line starts at the left and grows to the right.
const DAY_SLOTS = 78;

type WatchlistRowsProps = {
  items: WatchlistItem[];
  /** A stock that stopped trading has no page of its own. */
  onOpenInactive: (item: WatchlistItem) => void;
  onRemove: (item: WatchlistItem) => void;
  /** A finger held on the list. */
  onLongPress: () => void;
};

export function WatchlistRows({
  items,
  onOpenInactive,
  onRemove,
  onLongPress,
}: WatchlistRowsProps) {
  const longPress = useLongPress(onLongPress);
  return (
    <ul
      aria-label="หุ้นใน Watchlist"
      {...longPress}
      // Holding a link would otherwise select its text, or preview it on iPhone.
      className="divide-y divide-primary-100 [-webkit-touch-callout:none] pointer-coarse:select-none"
    >
      {items.map((item) => (
        <li key={item.symbol}>
          {item.active ? (
            <SwipeToRemove symbol={item.symbol} onRemove={() => onRemove(item)}>
              <WatchRow
                ticker={item.symbol}
                name={item.name}
                price={item.quote?.last ?? null}
                change={item.quote?.changePercent ?? null}
                spark={item.quote?.sparklineDay}
                sparkSlots={DAY_SLOTS}
                signal={item.signal?.label ?? null}
                href={`/stocks/${item.symbol}`}
              />
            </SwipeToRemove>
          ) : (
            <WatchRow
              ticker={item.symbol}
              name={item.name}
              price={null}
              change={null}
              status="inactive"
              onOpen={() => onOpenInactive(item)}
              onRemove={() => onRemove(item)}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
