'use client';

import { SlidersHorizontalIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Segmented } from '@/components/ui/Segmented';
import { Sheet } from '@/components/ui/Sheet';
import { useCandles } from '@/hooks/queries/useCandles';
import { useSearchedStock, useStock } from '@/hooks/queries/useStock';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import { useFullScreen } from '@/hooks/useFullScreen';
import { ApiError } from '@/lib/api/client';
import type { ChartRange } from '@/lib/api/stocks';
import type { IndicatorId } from '@/lib/indicatorCatalog';
import { CHART_RANGES, RANGE_LABELS } from '../chartRanges';
import { ChartCard } from '../components/ChartCard';
import { FullScreenTitle } from '../components/FullScreenTitle';
import { IndicatorPicker } from '../components/IndicatorPicker';
import { CompanyCard } from '../components/CompanyCard';
import { FactsSkeleton } from '../components/FactsCard';
import { PERFORMANCE_TITLE, PerformanceCard } from '../components/PerformanceCard';
import { StockError } from '../components/StockError';
import { StockHeader } from '../components/StockHeader';
import { StockHeaderSkeleton } from '../components/StockHeaderSkeleton';
import { rangeChange } from '../rangeChange';

/** Everything on a stock's page below the title. */
export function StockDetails({ symbol }: { symbol: string }) {
  const [range, setRange] = useState<ChartRange>('1D');
  // Asked together: the chart does not wait for the header.
  const { data: stock, error, isPending, refetch } = useStock(symbol);
  const candles = useCandles(symbol, range);
  const searchedStock = useSearchedStock(symbol);
  const toggleWatchlist = useToggleWatchlist();
  const fullScreen = useFullScreen();
  // shortcut: kept in memory and not drawn yet; F7.4–F7.6 draw the lines and remember the choice.
  const [indicators, setIndicators] = useState<IndicatorId[]>([]);
  const [isPickingIndicators, setPickingIndicators] = useState(false);

  // A failed refresh keeps the stock already on screen.
  if (!stock && !isPending) {
    // 400: not even shaped like a ticker, so it cannot exist either.
    const notFound = error instanceof ApiError && [400, 404].includes(error.status);
    return <StockError symbol={symbol} notFound={notFound} onRetry={() => void refetch()} />;
  }

  const change = rangeChange(range, stock, candles.data);
  const direction = change && (change.amount < 0 ? 'ลง' : 'ขึ้น');
  // A function, not a component: a component made here would remount and drop the keyboard focus.
  const rangePicker = (className: string) => (
    <Segmented
      label="ช่วงเวลากราฟ"
      options={CHART_RANGES}
      value={range}
      onChange={(value) => setRange(value as ChartRange)}
      className={className}
    />
  );
  const chart = {
    range,
    candles: candles.data,
    loading: candles.isPending || candles.isPlaceholderData,
    summary: `${symbol} ${RANGE_LABELS[range]}${change ? ` ${direction} ${Math.abs(change.percent).toFixed(2)}%` : ''}`,
    onRetry: () => void candles.refetch(),
  };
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
        {/* Six options only fit a 320px phone without their side padding. */}
        {rangePicker('max-xl:[&>button]:px-1 xl:w-105')}
        <ChartCard {...chart} onExpand={fullScreen.open} className="xl:order-last xl:col-span-2" />
        <Sheet
          variant="full"
          open={fullScreen.isOpen}
          onClose={fullScreen.close}
          title={<FullScreenTitle symbol={symbol} stock={stock} />}
          description={stock?.source.delayed && 'ล่าช้า 15 นาที'}
          // J8: in landscape the ranges move up into the header, to leave the height to the chart.
          actions={rangePicker('hidden w-auto short:flex [&>button]:px-3')}
        >
          <div className="flex h-full flex-col gap-2 pt-3">
            {rangePicker('mx-3 max-xl:[&>button]:px-1 short:hidden')}
            <ChartCard {...chart} isFullScreen className="h-auto min-h-0 flex-1" />
          </div>
        </Sheet>
        <IndicatorPicker
          open={isPickingIndicators}
          picked={indicators}
          range={range}
          onApply={(ids) => {
            setIndicators(ids);
            setPickingIndicators(false);
          }}
          onClose={() => setPickingIndicators(false)}
        />
        <Button
          variant="outlined"
          size="lg"
          icon={<SlidersHorizontalIcon />}
          onClick={() => setPickingIndicators(true)}
          className="justify-self-end"
        >
          Indicator
        </Button>
      </div>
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
