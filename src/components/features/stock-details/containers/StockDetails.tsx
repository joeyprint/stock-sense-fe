'use client';

import { useState } from 'react';
import { Segmented } from '@/components/ui/Segmented';
import { useCandles } from '@/hooks/queries/useCandles';
import { useSearchedStock, useStock } from '@/hooks/queries/useStock';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import { ApiError } from '@/lib/api/client';
import type { ChartRange } from '@/lib/api/stocks';
import { CHART_RANGES, RANGE_LABELS } from '../chartRanges';
import { ChartCard } from '../components/ChartCard';
import { StockError } from '../components/StockError';
import { StockHeader } from '../components/StockHeader';
import { StockHeaderSkeleton } from '../components/StockHeaderSkeleton';
import { rangeChange } from '../rangeChange';

/** Everything on a stock's page below the title. */
export function StockDetails({ symbol }: { symbol: string }) {
  const [range, setRange] = useState<ChartRange>('1M');
  // Asked together: the chart does not wait for the header.
  const { data: stock, error, isPending, refetch } = useStock(symbol);
  const candles = useCandles(symbol, range);
  const searchedStock = useSearchedStock(symbol);
  const toggleWatchlist = useToggleWatchlist();

  // A failed refresh keeps the stock already on screen.
  if (!stock && !isPending) {
    // 400: not even shaped like a ticker, so it cannot exist either.
    const notFound = error instanceof ApiError && [400, 404].includes(error.status);
    return <StockError symbol={symbol} notFound={notFound} onRetry={() => void refetch()} />;
  }

  const change = rangeChange(range, stock, candles.data);
  const direction = change && (change.amount < 0 ? 'ลง' : 'ขึ้น');
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {stock ? (
        <StockHeader
          stock={stock}
          change={change}
          period={RANGE_LABELS[range]}
          onToggleStar={() => toggleWatchlist({ symbol, inWatchlist: !stock.inWatchlist })}
        />
      ) : (
        <div aria-busy>
          <p role="status" className="sr-only">
            กำลังโหลดข้อมูล {symbol}
          </p>
          <StockHeaderSkeleton stock={searchedStock} />
        </div>
      )}
      <Segmented
        label="ช่วงเวลากราฟ"
        options={CHART_RANGES}
        value={range}
        onChange={(value) => setRange(value as ChartRange)}
        // Six options only fit a 320px phone without their side padding.
        className="max-xl:[&>button]:px-1 xl:w-105"
      />
      <ChartCard
        range={range}
        candles={candles.data}
        loading={candles.isPending || candles.isPlaceholderData}
        summary={`${symbol} ${RANGE_LABELS[range]}${change ? ` ${direction} ${Math.abs(change.percent).toFixed(2)}%` : ''}`}
        onRetry={() => void candles.refetch()}
      />
    </div>
  );
}
