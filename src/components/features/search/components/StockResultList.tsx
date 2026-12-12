import Link from 'next/link';
import type { StockOption } from '@/components/shared/StockSearch';
import { cn } from '@/lib/utils';

type StockResultListProps = {
  stocks: StockOption[];
  /** The user is going to a stock's page. */
  onOpen: (symbol: string) => void;
  className?: string;
};

/** Search results as rows: each row goes to the stock's page. */
export function StockResultList({ stocks, onOpen, className }: StockResultListProps) {
  return (
    <ul aria-label="ผลการค้นหา" className={cn('divide-y divide-primary-100', className)}>
      {stocks.map(({ symbol, name, exchange }) => (
        <li key={symbol} className="flex items-center gap-2 py-2">
          <Link
            href={`/stocks/${symbol}`}
            onNavigate={() => onOpen(symbol)}
            className="flex min-h-12 min-w-0 flex-1 flex-col justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
          >
            <span className="font-bold">{symbol}</span>
            <span className="flex text-cap text-muted-foreground">
              <span className="truncate">{name}</span>
              <span className="shrink-0 whitespace-pre"> · {exchange}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
