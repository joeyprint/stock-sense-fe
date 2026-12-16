'use client';

import { useEffect, useEffectEvent, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ChartControls } from './ChartControls';
import type { ChartBand, ChartOverlayLine, ChartPanel, PanelTitle } from './chartOverlays';
import type { ChartBar } from './chartSeries';
import { drawPriceChart, type DrawnChart, type PriceChartOptions } from './drawPriceChart';

type PriceChartProps = PriceChartOptions & {
  /** New bars update the chart in place. Give it a new `key` for another stock or range. */
  bars: readonly ChartBar[];
  /** Lines over the price (or the volume), e.g. averages. Change them freely: the chart is not drawn again. */
  overlays?: readonly ChartOverlayLine[];
  /** Shading between two lines, behind the bars. */
  bands?: readonly ChartBand[];
  /** Small charts under the price (RSI, MACD...). Each takes a quarter of the price's height: make the chart taller. */
  panels?: readonly ChartPanel[];
  /** Name and value in each panel's corner, by panel order. Changing them redraws nothing else. */
  panelTitles?: readonly PanelTitle[];
  /** Zoom buttons, 48px of the height. Fingers, wheel and trackpad work without them. */
  showControls?: boolean;
  /** Opens a full-screen view. Adds its button to the controls on phones and tablets. */
  onExpand?: () => void;
  /** Replaces the zoom hint beside the buttons; null for none. */
  controlsHint?: ReactNode;
  /** What the chart shows, for screen readers, e.g. "NVDA 1 เดือน ขึ้น 2.14%". */
  summary: string;
  className?: string;
};

// Stable empties, so no overlays never re-sets them.
const NONE: readonly ChartOverlayLine[] = [];
const NO_BANDS: readonly ChartBand[] = [];
const NO_PANELS: readonly ChartPanel[] = [];
const NO_TITLES: readonly PanelTitle[] = [];

/** Price chart (Hi-fi "Docs · Chart") on Lightweight Charts v5. Line colour follows the range's direction. */
function PriceChart({
  bars,
  overlays = NONE,
  bands = NO_BANDS,
  panels = NO_PANELS,
  panelTitles = NO_TITLES,
  type = 'line',
  showVolume = false,
  showLastPrice = false,
  isShaded,
  onPointBar,
  room,
  showControls = false,
  onExpand,
  controlsHint,
  summary,
  className,
}: PriceChartProps) {
  const box = useRef<HTMLDivElement>(null);
  const chartRef = useRef<DrawnChart>(null);
  const isEmpty = bars.length === 0;

  // Sees the latest bars without redrawing for them: the effect below passes them on.
  const draw = useEffectEvent((element: HTMLElement) =>
    drawPriceChart(element, bars, { type, showVolume, showLastPrice, isShaded, onPointBar, room }),
  );
  useEffect(() => {
    if (!box.current || isEmpty) return;
    const chart = draw(box.current);
    chartRef.current = chart;
    return () => {
      chartRef.current = null;
      chart.remove();
    };
    // The room by value: a new object each render must not redraw.
  }, [isEmpty, type, showVolume, showLastPrice, isShaded, onPointBar, room?.until, room?.step]);
  useEffect(() => {
    if (!isEmpty) chartRef.current?.update(bars);
  }, [bars, isEmpty]);
  // After the effect above, also when the chart is drawn again (type, volume...).
  useEffect(() => {
    if (isEmpty) return;
    chartRef.current?.setOverlays(overlays, bands);
    chartRef.current?.setPanels(panels);
  }, [
    overlays,
    bands,
    panels,
    isEmpty,
    type,
    showVolume,
    showLastPrice,
    isShaded,
    onPointBar,
    room?.until,
    room?.step,
  ]);
  // After the panels: a rebuild starts them with no titles.
  useEffect(() => {
    if (!isEmpty) chartRef.current?.setPanelTitles(panelTitles);
  }, [
    panelTitles,
    panels,
    isEmpty,
    type,
    showVolume,
    showLastPrice,
    isShaded,
    onPointBar,
    room?.until,
    room?.step,
  ]);

  return (
    // contain: the canvas has a fixed width, which would stop the page from getting narrower when a phone turns.
    <figure
      className={cn(
        'relative flex contain-inline-size h-55 w-full flex-col lg:h-75 short:flex-row-reverse short:gap-2',
        className,
      )}
    >
      {/* Not aria-hidden: the library puts its TradingView link in here, and Tab reaches it. */}
      {/* The ring: the wheel zooms this chart, after a click on it. */}
      <div
        ref={box}
        className="min-h-0 min-w-0 flex-1 rounded-md outline-offset-2 data-wheel-zoom:outline-2 data-wheel-zoom:outline-primary-300"
      />
      {showControls && !isEmpty && (
        <ChartControls
          onZoomIn={() => chartRef.current?.zoom(0.5)}
          onZoomOut={() => chartRef.current?.zoom(2)}
          onReset={() => chartRef.current?.reset()}
          onExpand={onExpand}
          {...(controlsHint !== undefined && { hint: controlsHint })}
        />
      )}
      <figcaption className="sr-only">{summary}</figcaption>
      {isEmpty && (
        <p className="absolute inset-0 grid place-items-center text-small text-muted-foreground">
          ไม่มีการซื้อขายในช่วงนี้
        </p>
      )}
    </figure>
  );
}

export {
  PriceChart,
  type ChartBand,
  type ChartBar,
  type ChartOverlayLine,
  type ChartPanel,
  type PanelTitle,
  type PriceChartProps,
};
