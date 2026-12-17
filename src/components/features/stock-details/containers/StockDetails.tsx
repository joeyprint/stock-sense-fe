'use client';

import { useState } from 'react';
import { useCandles } from '@/hooks/queries/useCandles';
import { useSearchedStock, useStock } from '@/hooks/queries/useStock';
import { useStockInsight } from '@/hooks/queries/useStockInsight';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import { ApiError } from '@/lib/api/client';
import type { ChartRange } from '@/lib/api/stocks';
import { RANGE_LABELS } from '../chartRanges';
import { CompanyCard } from '../components/CompanyCard';
import { FactsSkeleton } from '../components/FactsCard';
import { InsightDetailCard, InsightDetailSkeleton } from '../components/InsightDetailCard';
import { PERFORMANCE_TITLE, PerformanceCard } from '../components/PerformanceCard';
import { RiskCard } from '../components/RiskCard';
import { SignalCard } from '../components/SignalCard';
import { StockError } from '../components/StockError';
import { StockHeader } from '../components/StockHeader';
import { StockHeaderSkeleton } from '../components/StockHeaderSkeleton';
import { rangeChange } from '../rangeChange';
import { StockChart } from './StockChart';

/** Everything on a stock's page below the title. */
export function StockDetails({ symbol }: { symbol: string }) {
  const [range, setRange] = useState<ChartRange>('1D');
  // Asked together: the chart does not wait for the header.
  const { data: stock, error, isPending, refetch } = useStock(symbol);
  const candles = useCandles(symbol, range);
  // Apart from the details: the AI can take 20 seconds, and the page must not wait for it.
  const insight = useStockInsight(symbol);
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
      {/* Phones and tablets: button under the chart. Desktop: beside the ranges. */}
      <div className="grid gap-4 xl:grid-cols-[1fr_auto] xl:gap-6">
        <StockChart
          symbol={symbol}
          stock={stock}
          range={range}
          onRangeChange={setRange}
          summary={`${symbol} ${RANGE_LABELS[range]}${change ? ` ${direction} ${Math.abs(change.percent).toFixed(2)}%` : ''}`}
        />
      </div>
      {/* Side by side from tablets up, as on the Hi-fi. No signal under 60 days of history. */}
      {stock?.signal && (
        <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">
          <SignalCard signal={stock.signal} />
          <RiskCard risk={stock.signal.risk} />
        </div>
      )}
      {/* Written from the signal: none without one. Null, or failing, shows nothing. */}
      {stock?.signal &&
        (insight.isPending ? (
          <InsightDetailSkeleton />
        ) : (
          insight.data && <InsightDetailCard insight={insight.data} />
        ))}
      <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">
        {stock ? (
          <>
            <PerformanceCard changes={stock.changes} />
            <CompanyCard stock={stock} />
          </>
        ) : (
          <>
            <FactsSkeleton title={PERFORMANCE_TITLE} />
            <FactsSkeleton />
          </>
        )}
      </div>
    </div>
  );
}
