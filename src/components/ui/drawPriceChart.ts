import { ColorType, createChart, type UTCTimestamp } from 'lightweight-charts';
import {
  addCandles,
  addPriceLine,
  addShade,
  addVolume,
  token,
  type ChartBar,
  type FillSeries,
} from './chartSeries';

export type PriceChartOptions = {
  type?: 'line' | 'candle';
  /** Volume columns along the bottom. Needs `volume` on the bars. */
  showVolume?: boolean;
  /** Tag with the last close on the price axis. */
  showLastPrice?: boolean;
  /** Gray background behind the bars this returns true for. Define it outside the component: a new function redraws the chart. */
  isShaded?: (time: number) => boolean;
};

export type DrawnChart = {
  /** Puts newer bars in the chart already on screen. */
  update: (bars: readonly ChartBar[]) => void;
  remove: () => void;
};

const DAY_SECONDS = 86400;
// Thailand is UTC+7 all year.
const THAI_OFFSET_SECONDS = 25200;

/** Draws once. Newer bars of the same stock and range go through `update`. */
export function drawPriceChart(
  element: HTMLElement,
  bars: readonly ChartBar[],
  { type, showVolume, showLastPrice, isShaded }: PriceChartOptions,
): DrawnChart {
  // Daily bars are stamped 00:00 UTC of their trading date: moving those would be wrong.
  const intraday = bars.some((bar) => bar.time % DAY_SECONDS !== 0);
  // The library only draws UTC, so intraday times are moved to read as Thai time.
  const time = (bar: ChartBar) => (bar.time + (intraday ? THAI_OFFSET_SECONDS : 0)) as UTCTimestamp;

  const chart = createChart(element, {
    autoSize: true,
    layout: {
      background: { type: ColorType.Solid, color: 'transparent' },
      textColor: token('gray-700'),
      fontFamily: getComputedStyle(element).fontFamily,
    },
    // Gregorian years, like the exchange: plain th-TH would show 2569.
    localization: { locale: 'th-TH-u-ca-gregory' },
    grid: { vertLines: { visible: false }, horzLines: { color: token('gray-100') } },
    rightPriceScale: { borderVisible: false },
    timeScale: {
      borderVisible: false,
      timeVisible: intraday,
      secondsVisible: false,
      fixLeftEdge: true,
      fixRightEdge: true,
    },
    handleScroll: false,
    handleScale: false,
  });

  // Back to front: later series are drawn on top.
  const series: FillSeries[] = [];
  if (isShaded) series.push(addShade(chart, time, isShaded));
  if (showVolume) series.push(addVolume(chart, time));
  const addPrice = type === 'candle' ? addCandles : addPriceLine;
  series.push(addPrice(chart, time, { showLastPrice, aboveVolume: showVolume }));

  let drawnBars: readonly ChartBar[] = [];
  const update = (newBars: readonly ChartBar[]) => {
    if (newBars === drawnBars) return;
    drawnBars = newBars;
    series.forEach((fill) => fill(newBars));
    chart.timeScale().fitContent();
  };
  update(bars);
  return { update, remove: () => chart.remove() };
}
