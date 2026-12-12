import {
  AreaSeries,
  CandlestickSeries,
  ColorType,
  createChart,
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

export type PriceChartOptions = {
  type?: 'line' | 'candle';
  /** Volume columns along the bottom. Needs `volume` on the bars. */
  showVolume?: boolean;
  /** Tag with the last close on the price axis. */
  showLastPrice?: boolean;
  /** Gray background behind the bars this returns true for. Define it outside the component: a new function redraws the chart. */
  isShaded?: (time: number) => boolean;
};

const DAY_SECONDS = 86400;
// Thailand is UTC+7 all year.
const THAI_OFFSET_SECONDS = 25200;

// The canvas cannot use Tailwind classes, so colours come from the same CSS tokens at runtime.
const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

export function drawPriceChart(
  element: HTMLElement,
  bars: readonly ChartBar[],
  { type, showVolume, showLastPrice, isShaded }: PriceChartOptions,
): IChartApi {
  const up = token('chart-up') || token('success-600');
  const down = token('chart-dn') || token('error-600');
  // Daily bars are stamped 00:00 UTC of their trading date: moving those would be wrong.
  const intraday = bars.some((bar) => bar.time % DAY_SECONDS !== 0);
  // The library only draws UTC, so intraday times are moved to read as Thai time.
  const time = (bar: ChartBar) => (bar.time + (intraday ? THAI_OFFSET_SECONDS : 0)) as UTCTimestamp;
  const quiet = { priceLineVisible: false, lastValueVisible: false };

  const chart = createChart(element, {
    autoSize: true,
    layout: {
      background: { type: ColorType.Solid, color: 'transparent' },
      textColor: token('gray-600'),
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

  // First, so it sits behind everything: an area filling the whole height, clear where not shaded.
  if (isShaded) {
    const shade = chart.addSeries(AreaSeries, {
      ...quiet,
      priceScaleId: 'shade',
      lineVisible: false,
      crosshairMarkerVisible: false,
      autoscaleInfoProvider: () => ({ priceRange: { minValue: 0, maxValue: 1 } }),
    });
    shade.priceScale().applyOptions({ scaleMargins: { top: 0, bottom: 0 } });
    const gray = token('gray-100');
    shade.setData(
      bars.map((bar) => {
        const color = isShaded(bar.time) ? gray : 'transparent';
        return { time: time(bar), value: 1, topColor: color, bottomColor: color };
      }),
    );
  }

  if (showVolume) {
    const volume = chart.addSeries(HistogramSeries, {
      ...quiet,
      priceScaleId: 'volume',
      priceFormat: { type: 'volume' },
    });
    volume.priceScale().applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } });
    const upVolume = token('success-300');
    const downVolume = token('error-300');
    volume.setData(
      bars.map((bar) => ({
        time: time(bar),
        value: bar.volume ?? 0,
        color: bar.close >= bar.open ? upVolume : downVolume,
      })),
    );
  }

  const price =
    type === 'candle'
      ? chart.addSeries(CandlestickSeries, {
          ...quiet,
          lastValueVisible: showLastPrice,
          upColor: up,
          downColor: down,
          wickUpColor: up,
          wickDownColor: down,
          borderVisible: false,
        })
      : chart.addSeries(LineSeries, {
          ...quiet,
          lastValueVisible: showLastPrice,
          color: bars[bars.length - 1].close >= bars[0].close ? up : down,
          lineWidth: 2,
        });
  // Room for the volume columns under the price.
  if (showVolume) price.priceScale().applyOptions({ scaleMargins: { top: 0.1, bottom: 0.25 } });
  // One mapping for both: lines read `value`, candles read open/high/low/close.
  price.setData(
    bars.map((bar) =>
      type === 'candle'
        ? { time: time(bar), open: bar.open, high: bar.high, low: bar.low, close: bar.close }
        : { time: time(bar), value: bar.close },
    ),
  );
  chart.timeScale().fitContent();
  return chart;
}
