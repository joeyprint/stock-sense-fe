'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { drawPriceChart, type ChartBar, type PriceChartOptions } from './drawPriceChart';

type PriceChartProps = PriceChartOptions & {
  bars: readonly ChartBar[];
  /** What the chart shows, for screen readers, e.g. "NVDA 1 เดือน ขึ้น 2.14%". */
  summary: string;
  className?: string;
};

/** Price chart (Hi-fi "Docs · Chart") on Lightweight Charts v5. Line colour follows the range's direction. */
function PriceChart({
  bars,
  type = 'line',
  showVolume = false,
  showLastPrice = false,
  isShaded,
  summary,
  className,
}: PriceChartProps) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current || bars.length === 0) return;
    const chart = drawPriceChart(box.current, bars, { type, showVolume, showLastPrice, isShaded });
    return () => chart.remove();
  }, [bars, type, showVolume, showLastPrice, isShaded]);

  return (
    <figure className={cn('relative h-55 w-full lg:h-75', className)}>
      {/* Not aria-hidden: the library puts its TradingView link in here, and Tab reaches it. */}
      <div ref={box} className="size-full" />
      <figcaption className="sr-only">{summary}</figcaption>
      {bars.length === 0 && (
        <p className="absolute inset-0 grid place-items-center text-small text-muted-foreground">
          ไม่มีการซื้อขายในช่วงนี้
        </p>
      )}
    </figure>
  );
}

export { PriceChart, type ChartBar, type PriceChartProps };
