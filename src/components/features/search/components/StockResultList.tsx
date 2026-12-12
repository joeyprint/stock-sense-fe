import Link from 'next/link';
import { WatchStar } from '@/components/shared/WatchStar';
import type { StockSearchItem } from '@/lib/api/stocks';
import { cn } from '@/lib/utils';

type StockResultListProps = {
  stocks: StockSearchItem[];
  /** The user is going to a stock's page. */
  onOpen: (symbol: string) => void;
  onToggleStar: (stock: StockSearchItem) => void;
  className?: string;
};

/** Search results as rows: the name goes to the stock's page, the star changes the Watchlist. */
export function StockResultList({ stocks, onOpen, onToggleStar, className }: StockResultListProps) {
  return (
    <ul aria-label="ผลการค้นหา" className={cn('divide-y divide-primary-100', className)}>
      {stocks.map((stock) => (
        <li key={stock.symbol} className="flex items-center gap-2 py-2">
          <Link
            href={`/stocks/${stock.symbol}`}
            onNavigate={() => onOpen(stock.symbol)}
            className="flex min-h-12 min-w-0 flex-1 flex-col justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
          >
            <span className="font-bold">{stock.symbol}</span>
            <span className="flex text-cap text-muted-foreground">
              <span className="truncate">{stock.name}</span>
              <span className="shrink-0 whitespace-pre"> · {stock.exchange}</span>
            </span>
          </Link>
          <WatchStar
            symbol={stock.symbol}
            inWatchlist={stock.inWatchlist}
            onToggle={() => onToggleStar(stock)}
          />
        </li>
      ))}
    </ul>
  );
}
