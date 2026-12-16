import {
  HistogramSeries,
  LineSeries,
  LineStyle,
  type IChartApi,
  type IPanePrimitive,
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

/** A line in a panel; `histogram` draws columns from 0 instead, coloured by sign (MACD). */
export type ChartPanelLine = Omit<ChartOverlayLine, 'onVolume'> & {
  histogram?: { up: string; down: string };
};

/** A small chart under the price with its own scale (RSI, MACD...). Zooms and scrolls with the price. */
export type ChartPanel = {
  key: string;
  lines: readonly ChartPanelLine[];
  /** Fixed scale, e.g. 0–100, instead of fitting the lines on screen. */
  scale?: { min: number; max: number };
  /** Dashed level lines, e.g. 30 and 70, with their value on the axis. */
  levels?: readonly number[];
  levelColor?: string;
  /** Shading between two levels, behind the lines. */
  band?: { from: number; to: number; color: string };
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

/** A panel's name and value, e.g. "RSI 14  43.02", in its top-left corner (J8). */
export type PanelTitle = { label: string; value: string };

/** Text drawn on the pane, so it stays in the panel's corner however the chart is sized. */
class TitlePrimitive implements IPanePrimitive<Time> {
  private title: PanelTitle = { label: '', value: '' };
  private requestUpdate?: () => void;
  private readonly views: IPrimitivePaneView[] = [
    {
      zOrder: () => 'top',
      renderer: () => ({
        draw: (target) =>
          target.useMediaCoordinateSpace(({ context }) => {
            const { label, value } = this.title;
            if (!label) return;
            context.save();
            context.textBaseline = 'top';
            context.font = `700 12px ${this.font}`;
            const gap = context.measureText(`${label} `).width;
            context.font = `400 12px ${this.font}`;
            const width = gap + context.measureText(value).width;
            // The card's white behind the text, so a line running through the corner does not hide it.
            context.fillStyle = 'rgba(255, 255, 255, 0.85)';
            context.fillRect(4, 2, width + 8, 18);
            context.font = `700 12px ${this.font}`;
            context.fillStyle = token('gray-900');
            context.fillText(label, 8, 4);
            context.font = `400 12px ${this.font}`;
            context.fillStyle = token('gray-700');
            context.fillText(value, 8 + gap, 4);
            context.restore();
          }),
      }),
    },
  ];

  constructor(private readonly font: string) {}

  attached({ requestUpdate }: { requestUpdate: () => void }) {
    this.requestUpdate = requestUpdate;
  }

  detached() {
    this.requestUpdate = undefined;
  }

  update(title: PanelTitle | undefined) {
    this.title = title ?? { label: '', value: '' };
    this.requestUpdate?.();
  }

  paneViews() {
    return this.views;
  }
}

// The price pane is 3 parts, each panel 1: about Hi-fi J8 (220 + 72 per panel on phones).
const PRICE_STRETCH = 3;

/** Panels under the price, one pane each. A new set of panels or lines rebuilds them; new values only update. */
export function addPanels(chart: IChartApi, time: ToChartTime, font: string) {
  let shape = '';
  let titles: TitlePrimitive[] = [];
  let shownTitles: readonly PanelTitle[] = [];
  let series: ISeriesApi<'Line' | 'Histogram'>[][] = [];
  let bands: (BandPrimitive | undefined)[] = [];

  const bandOf = (panel: ChartPanel): ChartBand | undefined => {
    if (!panel.band) return undefined;
    const { from, to, color } = panel.band;
    const times = panel.lines[0]?.points ?? [];
    return {
      key: panel.key,
      upper: times.map((point) => ({ time: point.time, value: to })),
      lower: times.map((point) => ({ time: point.time, value: from })),
      color,
      opacity: 1,
    };
  };
  const dataOf = (line: ChartPanelLine) =>
    line.histogram
      ? line.points.map((point) =>
          point.value === null
            ? { time: time(point) }
            : {
                time: time(point),
                value: point.value,
                color: token(point.value >= 0 ? line.histogram!.up : line.histogram!.down),
              },
        )
      : toData(line.points, time);

  const setTitles = (newTitles: readonly PanelTitle[]) => {
    shownTitles = newTitles;
    titles.forEach((title, index) => title.update(newTitles[index]));
  };

  const setPanels = (panels: readonly ChartPanel[]) => {
    const newShape = panels
      .map((panel) => `${panel.key}:${panel.lines.map((line) => line.key).join(',')}`)
      .join('|');
    if (newShape !== shape) {
      shape = newShape;
      for (let index = chart.panes().length - 1; index > 0; index--) chart.removePane(index);
      series = panels.map((panel, index) =>
        panel.lines.map((line) => {
          const options = {
            ...quiet,
            color: token(line.color),
            ...(panel.scale && {
              autoscaleInfoProvider: () => ({
                priceRange: { minValue: panel.scale!.min, maxValue: panel.scale!.max },
              }),
            }),
          };
          return line.histogram
            ? chart.addSeries(HistogramSeries, options, index + 1)
            : chart.addSeries(
                LineSeries,
                {
                  ...options,
                  lineWidth: line.width as LineWidth,
                  lineStyle: line.dashed ? LineStyle.Dashed : LineStyle.Solid,
                },
                index + 1,
              );
        }),
      );
      bands = panels.map((panel, index) => {
        const first = series[index][0];
        if (!first) return undefined;
        for (const price of panel.levels ?? []) {
          first.createPriceLine({
            price,
            color: token(panel.levelColor ?? 'gray-500'),
            lineWidth: 1,
            lineStyle: LineStyle.Dashed,
            // shortcut: no number of its own: in a 72 px panel it covered the axis's numbers. J8 shows only the levels; that needs our own axis.
            axisLabelVisible: false,
            title: '',
          });
        }
        const band = bandOf(panel);
        if (!band) return undefined;
        const primitive = new BandPrimitive(band, time);
        first.attachPrimitive(primitive);
        return primitive;
      });
      chart.panes()[0]?.setStretchFactor(PRICE_STRETCH);
      // The old titles went with their panes.
      titles = panels.map((_, index) => {
        const title = new TitlePrimitive(font);
        chart.panes()[index + 1]?.attachPrimitive(title);
        return title;
      });
      setTitles(shownTitles);
    }
    panels.forEach((panel, index) => {
      panel.lines.forEach((line, lineIndex) => series[index][lineIndex].setData(dataOf(line)));
      const band = bandOf(panel);
      if (band) bands[index]?.update(band);
    });
  };

  return { setPanels, setTitles };
}
