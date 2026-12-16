import {
  LineSeries,
  LineStyle,
  type IChartApi,
  type IPrimitivePaneView,
  type ISeriesApi,
  type ISeriesPrimitive,
  type LineWidth,
  type SeriesAttachedParameter,
  type Time,
  type UTCTimestamp,
} from 'lightweight-charts';
import { token } from './chartSeries';

/** A value per bar; null where there is not enough history yet (nothing is drawn there). */
export type OverlayPoint = { time: number; value: number | null };

/** A line over the price, e.g. an average. Knows nothing of indicators: the caller picks the look. */
export type ChartOverlayLine = {
  /** Same key on the next render: the line is updated, not drawn again. */
  key: string;
  points: readonly OverlayPoint[];
  /** A colour token of globals.css without `--color-`, e.g. "primary-700". */
  color: string;
  width: number;
  dashed?: boolean;
  /** On the volume columns' scale instead of the price's. */
  onVolume?: boolean;
};

/** Shading between two lines, drawn behind the bars (Bollinger). Upper and lower share their times. */
export type ChartBand = {
  key: string;
  upper: readonly OverlayPoint[];
  lower: readonly OverlayPoint[];
  color: string;
  opacity: number;
};

type ToChartTime = (point: { time: number }) => UTCTimestamp;

const quiet = {
  priceLineVisible: false,
  lastValueVisible: false,
  crosshairMarkerVisible: false,
};
const toData = (points: readonly OverlayPoint[], time: ToChartTime) =>
  points.map((point) =>
    point.value === null ? { time: time(point) } : { time: time(point), value: point.value },
  );

/** Fills the space between two lines, under everything but the background. */
class BandPrimitive implements ISeriesPrimitive<Time> {
  private chart?: IChartApi;
  private series?: ISeriesApi<'Line'>;
  private requestUpdate?: () => void;
  private readonly views: IPrimitivePaneView[] = [
    {
      zOrder: () => 'bottom',
      renderer: () => ({
        draw: (target) => target.useMediaCoordinateSpace(({ context }) => this.draw(context)),
      }),
    },
  ];

  constructor(
    private band: ChartBand,
    private readonly time: ToChartTime,
  ) {}

  attached({ chart, series, requestUpdate }: SeriesAttachedParameter<Time>) {
    this.chart = chart as IChartApi;
    this.series = series as ISeriesApi<'Line'>;
    this.requestUpdate = requestUpdate;
  }

  detached() {
    this.chart = this.series = this.requestUpdate = undefined;
  }

  update(band: ChartBand) {
    this.band = band;
    this.requestUpdate?.();
  }

  paneViews() {
    return this.views;
  }

  private draw(context: CanvasRenderingContext2D) {
    const { chart, series, band } = this;
    if (!chart || !series) return;
    const timeScale = chart.timeScale();
    // Runs of bars where both lines have a value: a gap in history breaks the shading.
    const runs: { x: number; top: number; bottom: number }[][] = [[]];
    band.upper.forEach((upper, index) => {
      const lower = band.lower[index];
      const x = timeScale.timeToCoordinate(this.time(upper));
      const top = upper.value === null ? null : series.priceToCoordinate(upper.value);
      const bottom = lower?.value == null ? null : series.priceToCoordinate(lower.value);
      if (x === null || top === null || bottom === null) runs.push([]);
      else runs.at(-1)!.push({ x, top, bottom });
    });
    context.save();
    context.globalAlpha = band.opacity;
    context.fillStyle = token(band.color);
    for (const run of runs.filter((points) => points.length > 1)) {
      context.beginPath();
      run.forEach(({ x, top }, index) => (index ? context.lineTo(x, top) : context.moveTo(x, top)));
      [...run].reverse().forEach(({ x, bottom }) => context.lineTo(x, bottom));
      context.closePath();
      context.fill();
    }
    context.restore();
  }
}

/** Lines and bands over the price, kept by key: setting them again only changes what changed. */
export function addOverlays(chart: IChartApi, time: ToChartTime) {
  const lines = new Map<string, ISeriesApi<'Line'>>();
  const bands = new Map<string, { host: ISeriesApi<'Line'>; primitive: BandPrimitive }>();

  return (newLines: readonly ChartOverlayLine[], newBands: readonly ChartBand[]) => {
    for (const [key, series] of lines) {
      if (!newLines.some((line) => line.key === key)) {
        chart.removeSeries(series);
        lines.delete(key);
      }
    }
    for (const [key, { host }] of bands) {
      if (!newBands.some((band) => band.key === key)) {
        chart.removeSeries(host);
        bands.delete(key);
      }
    }

    for (const line of newLines) {
      const options = {
        color: token(line.color),
        // The library types widths as 1–4 px; the canvas draws 1.5 and 2.5 too (J8 · สเปก).
        lineWidth: line.width as LineWidth,
        // shortcut: one dash pattern for all; J8 asks 6 4 / 5 3 / 4 3, close enough at 2 px. A custom series if it matters.
        lineStyle: line.dashed ? LineStyle.Dashed : LineStyle.Solid,
      };
      let series = lines.get(line.key);
      if (series) series.applyOptions(options);
      else {
        series = chart.addSeries(LineSeries, {
          ...quiet,
          ...options,
          ...(line.onVolume && { priceScaleId: 'volume' }),
        });
        lines.set(line.key, series);
      }
      series.setData(toData(line.points, time));
    }

    for (const band of newBands) {
      const kept = bands.get(band.key);
      if (kept) {
        kept.host.setData(toData(band.upper, time));
        kept.primitive.update(band);
        continue;
      }
      // An unseen line on the price scale carries the shading, so it moves and scales with the price.
      const host = chart.addSeries(LineSeries, { ...quiet, lineVisible: false });
      host.setData(toData(band.upper, time));
      const primitive = new BandPrimitive(band, time);
      host.attachPrimitive(primitive);
      bands.set(band.key, { host, primitive });
    }
  };
}
