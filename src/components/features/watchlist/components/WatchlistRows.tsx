import { WatchRow } from '@/components/shared/WatchRow';
import type { WatchlistItem } from '@/lib/api/watchlist';
import { SwipeToRemove } from './SwipeToRemove';

type WatchlistRowsProps = {
  items: WatchlistItem[];
  /** A stock that stopped trading has no page of its own. */
  onOpenInactive: (item: WatchlistItem) => void;
  onRemove: (item: WatchlistItem) => void;
};

export function WatchlistRows({ items, onOpenInactive, onRemove }: WatchlistRowsProps) {
  return (
    <ul aria-label="หุ้นใน Watchlist" className="divide-y divide-primary-100">
      {items.map((item) => (
        <li key={item.symbol}>
          {item.active ? (
            <SwipeToRemove symbol={item.symbol} onRemove={() => onRemove(item)}>
              <WatchRow
                ticker={item.symbol}
                name={item.name}
                price={item.quote?.last ?? null}
                change={item.quote?.changePercent ?? null}
                spark={item.quote?.sparkline}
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
