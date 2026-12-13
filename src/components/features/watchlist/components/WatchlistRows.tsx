import { WatchRow } from '@/components/shared/WatchRow';
import type { WatchlistItem } from '@/lib/api/watchlist';

type WatchlistRowsProps = {
  items: WatchlistItem[];
  /** A stock that stopped trading has no page of its own. */
  onOpenInactive: (item: WatchlistItem) => void;
  onRemoveInactive: (symbol: string) => void;
};

export function WatchlistRows({ items, onOpenInactive, onRemoveInactive }: WatchlistRowsProps) {
  return (
    <ul aria-label="หุ้นใน Watchlist" className="divide-y divide-primary-100">
      {items.map((item) => (
        <li key={item.symbol}>
          <WatchRow
            ticker={item.symbol}
            name={item.name}
            price={item.quote?.last ?? null}
            change={item.quote?.changePercent ?? null}
            spark={item.quote?.sparkline}
            status={item.active ? 'active' : 'inactive'}
            href={`/stocks/${item.symbol}`}
            onOpen={() => onOpenInactive(item)}
            onRemove={() => onRemoveInactive(item.symbol)}
          />
        </li>
      ))}
    </ul>
  );
}
