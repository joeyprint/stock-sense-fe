import { PriceChange } from '@/components/ui/PriceChange';
import type { StockDetails } from '@/lib/api/stocks';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';

/** J8 full-screen header: ticker, latest price and today's change, coloured by direction. */
export function FullScreenTitle({ symbol, stock }: { symbol: string; stock?: StockDetails }) {
  const today = stock?.changes.find(({ range }) => range === '1D')?.percent ?? null;
  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      {symbol}
      {stock?.price && (
        <span
          className={cn(
            'inline-flex items-baseline gap-1 text-body font-bold tabular-nums',
            today == null || today === 0 ? 'text-gray-600' : today > 0 ? 'text-up' : 'text-dn',
          )}
        >
          {formatNumber(stock.price.last)}
          {today != null && <PriceChange value={today} size="lg" />}
        </span>
      )}
    </span>
  );
}
