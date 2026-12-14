import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Lottie } from '@/components/ui/Lottie';
import { PriceChart } from '@/components/ui/PriceChart';
import type { Candles, ChartRange } from '@/lib/api/stocks';
import { isOutsideRegularHours } from '@/lib/marketHours';
import { cn } from '@/lib/utils';
import { RANGE_LABELS } from '../chartRanges';

const INTERVAL_LABELS = { 1: 'แท่งละ 1 นาที', 5: 'แท่งละ 5 นาที', 1440: 'แท่งละ 1 วัน' };

type ChartCardProps = {
  /** Range picked. `candles` may still be the one before while this one loads. */
  range: ChartRange;
  candles: Candles | undefined;
  loading: boolean;
  /** What the chart shows, for screen readers. */
  summary: string;
  onRetry: () => void;
  className?: string;
};

/** Candles + volume in a card, with its loading and error states. Always the same height. */
export function ChartCard({
  range,
  candles,
  loading,
  summary,
  onRetry,
  className,
}: ChartCardProps) {
  return (
    <Card aria-busy={loading} className={cn('p-3 pb-2', className)}>
      <div className="flex min-h-5 flex-wrap justify-between gap-x-4 px-1 text-cap text-muted-foreground">
        {candles?.range === '1D' && (
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-3 rounded-sm border border-border bg-gray-100" />
            ก่อนเปิดและหลังปิดตลาด
          </span>
        )}
        {candles && <span className="ml-auto">{INTERVAL_LABELS[candles.intervalMinutes]}</span>}
      </div>
      {/* Chart 220 / 300, plus 48 for the zoom buttons. */}
      <div className="relative mt-2 h-67 lg:h-87">
        {candles && (
          <PriceChart
            key={`${candles.symbol} ${candles.range}`}
            bars={candles.bars}
            type="candle"
            showVolume
            showLastPrice
            showControls
            isShaded={candles.range === '1D' ? isOutsideRegularHours : undefined}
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
