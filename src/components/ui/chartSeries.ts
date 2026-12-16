import {
  AreaSeries,
  CandlestickSeries,
  HistogramSeries,
  LineSeries,
  type IChartApi,
  type UTCTimestamp,
} from 'lightweight-charts';

/** One bar as the API sends it (CandlesEnvelope.bars): time in UNIX seconds, oldest first. */
export type ChartBar = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
};

/** Puts bars in a series that is already on the chart, replacing the ones before. */
export type FillSeries = (bars: readonly ChartBar[]) => void;
type ToChartTime = (bar: { time: number }) => UTCTimestamp;

// The canvas cannot use Tailwind classes, so colours come from the same CSS tokens at runtime.
export const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

const quiet = { priceLineVisible: false, lastValueVisible: false };
const priceColors = () => ({
  up: token('chart-up') || token('success-600'),
  down: token('chart-dn') || token('error-600'),
});

/** Gray background: an area filling the whole height, clear where not shaded. Add it first, so it sits behind. */
export function addShade(
  chart: IChartApi,
  time: ToChartTime,
  isShaded: (time: number) => boolean,
): (slots: readonly { time: number }[]) => void {
  const shade = chart.addSeries(AreaSeries, {
    ...quiet,
    priceScaleId: 'shade',
    lineVisible: false,
    crosshairMarkerVisible: false,
    autoscaleInfoProvider: () => ({ priceRange: { minValue: 0, maxValue: 1 } }),
  });
  shade.priceScale().applyOptions({ scaleMargins: { top: 0, bottom: 0 } });
  const gray = token('gray-100');
  return (slots) =>
    shade.setData(
      slots.map((slot) => {
        const color = isShaded(slot.time) ? gray : 'transparent';
        return { time: time(slot), value: 1, topColor: color, bottomColor: color };
      }),
    );
}

/** Volume columns along the bottom fifth. */
export function addVolume(chart: IChartApi, time: ToChartTime): FillSeries {
  const volume = chart.addSeries(HistogramSeries, {
    ...quiet,
    priceScaleId: 'volume',
    priceFormat: { type: 'volume' },
  });
  volume.priceScale().applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } });
  const up = token('success-300');
  const down = token('error-300');
  return (bars) =>
    volume.setData(
      bars.map((bar) => ({
        time: time(bar),
        value: bar.volume ?? 0,
        color: bar.close >= bar.open ? up : down,
      })),
    );
}

// Room for the volume columns under the price.
const ABOVE_VOLUME = { top: 0.1, bottom: 0.25 };
type PriceOptions = { showLastPrice?: boolean; aboveVolume?: boolean };

export function addCandles(
  chart: IChartApi,
  time: ToChartTime,
  { showLastPrice, aboveVolume }: PriceOptions,
): FillSeries {
  const { up, down } = priceColors();
  const candles = chart.addSeries(CandlestickSeries, {
    ...quiet,
    lastValueVisible: showLastPrice,
    upColor: up,
    downColor: down,
    wickUpColor: up,
    wickDownColor: down,
    borderVisible: false,
  });
  if (aboveVolume) candles.priceScale().applyOptions({ scaleMargins: ABOVE_VOLUME });
  return (bars) =>
    candles.setData(
      bars.map((bar) => {
        const { open, high, low, close } = bar;
        return { time: time(bar), open, high, low, close };
      }),
    );
}

/** Line of closes, green when the last one is at or above the first. */
export function addPriceLine(
  chart: IChartApi,
  time: ToChartTime,
  { showLastPrice, aboveVolume }: PriceOptions,
): FillSeries {
  const { up, down } = priceColors();
  const line = chart.addSeries(LineSeries, {
    ...quiet,
    lastValueVisible: showLastPrice,
    lineWidth: 2,
  });
  if (aboveVolume) line.priceScale().applyOptions({ scaleMargins: ABOVE_VOLUME });
  return (bars) => {
    line.applyOptions({ color: bars[bars.length - 1].close >= bars[0].close ? up : down });
    line.setData(bars.map((bar) => ({ time: time(bar), value: bar.close })));
  };
}
