'use client';

import { useMemo, useState } from 'react';
import { PriceChange } from '@/components/ui/PriceChange';
import { PriceChart } from '@/components/ui/PriceChart';
import { Segmented } from '@/components/ui/Segmented';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';
import { CHART_RANGES, sampleBars, type ChartRange } from './sampleBars';

/** Chart card from the Hi-fi example: last price + change on top, range picker below. Sample data only. */
export function PriceChartDemo({
  type = 'line',
  compact,
  className,
}: {
  type?: 'line' | 'candle';
  /** Smaller chart for anatomy and overview tiles. */
  compact?: boolean;
  className?: string;
}) {
  const [range, setRange] = useState<ChartRange>('1M');
  const bars = useMemo(() => sampleBars(range), [range]);
  const first = bars[0].close;
  const last = bars[bars.length - 1].close;
  const percent = ((last - first) / first) * 100;
  const direction = percent >= 0 ? 'ขึ้น' : 'ลง';
  return (
    <div
      className={cn(
        'flex w-full max-w-md flex-col gap-3 rounded-xl border border-border bg-card p-4',
        className,
      )}
    >
      <div className="flex items-baseline justify-between">
        <p className="text-body font-bold tabular-nums">{formatPrice(last)}</p>
        <PriceChange value={percent} size="lg" />
      </div>
      <PriceChart
        key={range}
        bars={bars}
        type={type}
        summary={`NVDA ช่วง ${range} ${direction} ${Math.abs(percent).toFixed(2)}%`}
        className={compact ? 'h-32 lg:h-32' : undefined}
      />
      <Segmented
        label="ช่วงเวลากราฟ"
        options={[...CHART_RANGES]}
        value={range}
        onChange={(value) => setRange(value as ChartRange)}
        size="sm"
      />
    </div>
  );
}
