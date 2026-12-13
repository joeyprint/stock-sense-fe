import { WatchRow } from '@/components/shared/WatchRow';
import type { WatchlistItem } from '@/lib/api/watchlist';

export function WatchlistRows({ items }: { items: WatchlistItem[] }) {
  return (
    <ul aria-label="หุ้นใน Watchlist" className="divide-y divide-primary-100">
      {items.map(({ symbol, name, active, quote }) => (
        <li key={symbol}>
          <WatchRow
            ticker={symbol}
            name={name}
            price={quote?.last ?? null}
            change={quote?.changePercent ?? null}
            spark={quote?.sparkline}
            status={active ? 'active' : 'inactive'}
            href={`/stocks/${symbol}`}
          />
        </li>
      ))}
    </ul>
  );
}
