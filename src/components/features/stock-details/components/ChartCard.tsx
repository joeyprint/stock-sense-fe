import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Lottie } from '@/components/ui/Lottie';
import { PriceChart, type ChartBar } from '@/components/ui/PriceChart';
import type { Candles, ChartRange } from '@/lib/api/stocks';
import { afterHoursEnd, isOutsideRegularHours } from '@/lib/marketHours';
import { cn } from '@/lib/utils';
import { indicatorLegend, type IndicatorLayers } from '../indicatorLayers';
import { RANGE_LABELS } from '../chartRanges';
import { barTime, ChartReadout } from './ChartReadout';
import { IndicatorLegend } from './IndicatorLegend';

const NO_BARS: readonly ChartBar[] = [];

// Literal classes so Tailwind sees them: 0, 1 or 2 panels (the catalog allows 2).
const HEIGHTS = ['h-67 lg:h-87', 'h-85 lg:h-112', 'h-103 lg:h-137'];

const INTERVAL_LABELS = { 1: 'แท่งละ 1 นาที', 5: 'แท่งละ 5 นาที', 1440: 'แท่งละ 1 วัน' };

type ChartCardProps = {
  /** Range picked. `candles` may still be the one before while this one loads. */
  range: ChartRange;
  candles: Candles | undefined;
  loading: boolean;
  /** What the chart shows, for screen readers. */
  summary: string;
  onRetry: () => void;
  onExpand?: () => void;
  /** Lines over the price and panels under it, of the same range as `candles`. */
  indicators?: IndicatorLayers;
  /** Fills its parent, without the card around it. For the full-screen view. */
  isFullScreen?: boolean;
  className?: string;
};

/** Candles + volume in a card, with its loading and error states. Always the same height. */
export function ChartCard({
  range,
  candles,
  loading,
  summary,
  onRetry,
  onExpand,
  indicators,
  isFullScreen = false,
  className,
}: ChartCardProps) {
  const [pointedBar, setPointedBar] = useState<ChartBar | null>(null);
  const bars = candles?.bars ?? NO_BARS;
  // Nothing pointed at, or it was in a chart that is gone: the latest bar.
  const shownBar = pointedBar && bars.includes(pointedBar) ? pointedBar : bars.at(-1);
  // Indicator values at that same bar: the legend and the panels' corners follow the pointer too.
  const legend = useMemo(
    () =>
      indicators && shownBar && indicatorLegend(indicators, bars.indexOf(shownBar), shownBar.time),
    [indicators, bars, shownBar],
  );
  return (
    <Card
      aria-busy={loading}
      className={cn(
        'p-3 pb-2',
        isFullScreen && 'flex h-full flex-col rounded-none border-0 pt-0 shadow-none',
        className,
      )}
    >
      {/* J8: landscape full screen keeps one line of numbers, so the chart gets the height. */}
      <div
        className={cn(
          'flex min-h-5 flex-wrap justify-between gap-x-4 px-1 text-cap text-muted-foreground',
          isFullScreen && 'short:hidden',
        )}
      >
        {candles && shownBar && <span>{barTime(shownBar, candles.intervalMinutes === 1440)}</span>}
        {candles?.range === '1D' && (
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-3 rounded-sm border border-border bg-gray-100" />
            ก่อนเปิดและหลังปิดตลาด
          </span>
        )}
        {candles && <span className="ml-auto">{INTERVAL_LABELS[candles.intervalMinutes]}</span>}
      </div>
      {/* Keeps its space while loading, so the chart does not jump. */}
      <div className="mt-1 min-h-10 md:min-h-5">{shownBar && <ChartReadout bar={shownBar} />}</div>
      {legend && (
        <div className="mt-2">
          <IndicatorLegend entries={legend.overlays} />
        </div>
      )}
      {/* Chart 220 / 300, plus 48 for the zoom buttons, plus a panel's 72 / 100 each (J8). */}
      <div
        className={cn(
          'relative mt-2',
          HEIGHTS[indicators?.panels.length ?? 0],
          isFullScreen && 'h-auto min-h-0 flex-1 lg:h-auto',
        )}
      >
        {candles && (
          <PriceChart
            key={`${candles.symbol} ${candles.range}`}
            bars={candles.bars}
            type="candle"
            showVolume
            showLastPrice
            showControls
            {...indicators}
            panelTitles={legend?.panels}
            onPointBar={setPointedBar}
            onExpand={onExpand}
            controlsHint={isFullScreen ? 'หมุนจอเพื่อดูกว้างขึ้น' : undefined}
            isShaded={candles.range === '1D' ? isOutsideRegularHours : undefined}
            // 1D runs to the end of after-hours, so the day grows from the left like other apps (Joey, 16 Dec).
            // shortcut: half days end after-hours at 17:00, so the last 3 hours stay empty; fix when the API sends the day's close.
            room={
              candles.range === '1D' && candles.bars.length
                ? { until: afterHoursEnd(candles.bars[0].time), step: candles.intervalMinutes * 60 }
                : undefined
            }
            summary={summary}
            className={cn('h-full transition-opacity lg:h-full', loading && 'opacity-40')}
          />
        )}
        {loading && candles && (
          <p
            role="status"
            className="absolute inset-0 grid place-items-center text-small text-muted-foreground"
          >
            <span className="rounded-full bg-white px-3 py-1">
              กำลังโหลดกราฟ {RANGE_LABELS[range]}…
            </span>
          </p>
        )}
        {loading && !candles && (
          <div className="flex h-full flex-col items-center justify-center gap-2">
            <Lottie src="/lottie/chart-loading.json" className="h-45 w-full max-w-75" />
            <p role="status" className="text-cap text-muted-foreground motion-safe:animate-pulse">
              กำลังโหลดกราฟ {RANGE_LABELS[range]}…
            </p>
          </div>
        )}
        {!candles && !loading && (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-small text-muted-foreground">
            <p>โหลดกราฟ {RANGE_LABELS[range]} ไม่ได้ ลองใหม่อีกครั้ง หรือดูช่วงอื่นก่อน</p>
            <Button variant="outlined" size="lg" onClick={onRetry}>
              ลองใหม่
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
