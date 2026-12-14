'use client';

import { useEffect, useEffectEvent, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { ChartBar } from './chartSeries';
import { drawPriceChart, type DrawnChart, type PriceChartOptions } from './drawPriceChart';

type PriceChartProps = PriceChartOptions & {
  /** New bars update the chart in place. Give it a new `key` for another stock or range. */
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
  const chartRef = useRef<DrawnChart>(null);
  const isEmpty = bars.length === 0;

  // Sees the latest bars without redrawing for them: the effect below passes them on.
  const draw = useEffectEvent((element: HTMLElement) =>
    drawPriceChart(element, bars, { type, showVolume, showLastPrice, isShaded }),
  );
  useEffect(() => {
    if (!box.current || isEmpty) return;
    const chart = draw(box.current);
    chartRef.current = chart;
    return () => {
      chartRef.current = null;
      chart.remove();
    };
  }, [isEmpty, type, showVolume, showLastPrice, isShaded]);
  useEffect(() => {
    if (!isEmpty) chartRef.current?.update(bars);
  }, [bars, isEmpty]);

  return (
    <figure className={cn('relative h-55 w-full lg:h-75', className)}>
      {/* Not aria-hidden: the library puts its TradingView link in here, and Tab reaches it. */}
      <div ref={box} className="size-full" />
      <figcaption className="sr-only">{summary}</figcaption>
      {isEmpty && (
        <p className="absolute inset-0 grid place-items-center text-small text-muted-foreground">
          ไม่มีการซื้อขายในช่วงนี้
        </p>
      )}
    </figure>
  );
}

export { PriceChart, type ChartBar, type PriceChartProps };
