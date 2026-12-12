'use client';

import {
  CandlestickSeries,
  ColorType,
  createChart,
  LineSeries,
  type UTCTimestamp,
} from 'lightweight-charts';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/** One bar as the API sends it (CandlesEnvelope.bars): time in UNIX seconds, oldest first. */
type ChartBar = { time: number; open: number; high: number; low: number; close: number };

type PriceChartProps = {
  bars: readonly ChartBar[];
  type?: 'line' | 'candle';
  /** What the chart shows, for screen readers, e.g. "NVDA 1 เดือน ขึ้น 2.14%". */
  summary: string;
  className?: string;
};

const DAY_SECONDS = 86400;

// The canvas cannot use Tailwind classes, so colours come from the same CSS tokens at runtime.
const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

/** Price chart (Hi-fi "Docs · Chart") on Lightweight Charts v5. Line colour follows the range's direction. */
function PriceChart({ bars, type = 'line', summary, className }: PriceChartProps) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current;
    if (!element || bars.length === 0) return;
    const up = token('chart-up') || token('success-600');
    const down = token('chart-dn') || token('error-600');
    const rising = bars[bars.length - 1].close >= bars[0].close;
    const chart = createChart(element, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: token('gray-600'),
        fontFamily: getComputedStyle(element).fontFamily,
      },
      grid: { vertLines: { visible: false }, horzLines: { color: token('gray-100') } },
      rightPriceScale: { borderVisible: false },
      // shortcut: axis shows UTC times, F3.5 switches it to Thai time for the Stock page.
      timeScale: {
        borderVisible: false,
        timeVisible: bars.length > 1 && bars[1].time - bars[0].time < DAY_SECONDS,
        fixLeftEdge: true,
        fixRightEdge: true,
      },
      handleScroll: false,
      handleScale: false,
    });
    const time = (bar: ChartBar) => bar.time as UTCTimestamp;
    if (type === 'candle') {
      chart
        .addSeries(CandlestickSeries, {
          upColor: up,
          downColor: down,
          wickUpColor: up,
          wickDownColor: down,
          borderVisible: false,
          priceLineVisible: false,
          lastValueVisible: false,
        })
        .setData(bars.map((bar) => ({ ...bar, time: time(bar) })));
    } else {
      chart
        .addSeries(LineSeries, {
          color: rising ? up : down,
          lineWidth: 2,
          priceLineVisible: false,
          lastValueVisible: false,
        })
        .setData(bars.map((bar) => ({ time: time(bar), value: bar.close })));
    }
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [bars, type]);

  return (
    <figure className={cn('relative h-55 w-full lg:h-75', className)}>
      <div ref={box} aria-hidden className="size-full" />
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
