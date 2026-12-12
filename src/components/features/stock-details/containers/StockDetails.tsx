'use client';

import { useSearchedStock, useStock } from '@/hooks/queries/useStock';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import { ApiError } from '@/lib/api/client';
import { StockError } from '../components/StockError';
import { StockHeader } from '../components/StockHeader';
import { StockHeaderSkeleton } from '../components/StockHeaderSkeleton';

/** Everything on a stock's page below the title. */
export function StockDetails({ symbol }: { symbol: string }) {
  const { data: stock, error, isPending, refetch } = useStock(symbol);
  const searchedStock = useSearchedStock(symbol);
  const toggleWatchlist = useToggleWatchlist();

  if (isPending) {
    return (
      <div aria-busy>
        <p role="status" className="sr-only">
          กำลังโหลดข้อมูล {symbol}
        </p>
        <StockHeaderSkeleton stock={searchedStock} />
      </div>
    );
  }
  // A failed refresh keeps the stock already on screen.
  if (!stock) {
    // 400: not even shaped like a ticker, so it cannot exist either.
    const notFound = error instanceof ApiError && [400, 404].includes(error.status);
    return <StockError symbol={symbol} notFound={notFound} onRetry={() => void refetch()} />;
  }

  const { amount, percent } = stock.changes.find(({ range }) => range === '1D') ?? {};
  return (
    <StockHeader
      stock={stock}
      change={amount != null && percent != null ? { amount, percent } : null}
      period="1 วัน"
      onToggleStar={() => toggleWatchlist({ symbol, inWatchlist: !stock.inWatchlist })}
    />
  );
}
