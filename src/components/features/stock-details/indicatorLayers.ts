import type {
  ChartBand,
  ChartOverlayLine,
  ChartPanel,
  PanelTitle,
} from '@/components/ui/PriceChart';
import type { IndicatorSeries } from '@/lib/api/stocks';
import { formatNumber, formatVolume } from '@/lib/format';
import { indicatorInfo, INDICATORS, type IndicatorId } from '@/lib/indicatorCatalog';

export type IndicatorLayers = {
  overlays: ChartOverlayLine[];
  bands: ChartBand[];
  panels: ChartPanel[];
};

/** The API's lines in the catalog's look (J8 · สเปก): what PriceChart draws. Panels keep the order asked. */
export function indicatorLayers(series: readonly IndicatorSeries[]): IndicatorLayers {
  const layers: IndicatorLayers = { overlays: [], bands: [], panels: [] };
  for (const { id, lines, levels } of series) {
    const info = INDICATORS.find((item) => item.id === id);
    // An id this app does not know yet (a newer API): skip it rather than guess its look.
    if (!info) continue;
    const points = (name: string) => lines.find((line) => line.name === name)?.points ?? [];
    // Catalog order: the MACD histogram first, so its lines sit on top.
    const styled = Object.entries(info.lines).map(([name, style]) => ({
      key: `${id}.${name}`,
      points: points(name),
      color: style.color,
      width: style.width,
      dashed: !!style.dash,
      ...(style.histogram && { histogram: style.histogram }),
    }));

    if (info.placement === 'panel') {
      layers.panels.push({
        key: id,
        lines: styled,
        levels,
        ...(info.levelColor && { levelColor: info.levelColor }),
        ...(info.scale && { scale: info.scale }),
        ...(info.band && { band: info.band }),
      });
      continue;
    }
    layers.overlays.push(
      ...styled.map((line) => ({ ...line, onVolume: info.placement === 'volume' })),
    );
    if (info.fill) {
      const { from, to, color, opacity } = info.fill;
      layers.bands.push({ key: id, upper: points(from), lower: points(to), color, opacity });
    }
  }
  return layers;
}

/** One line of the legend over the price, e.g. "EMA 20 145.64" with its colour. */
export type LegendEntry = {
  id: string;
  label: string;
  color: string;
  dashed: boolean;
  value: string;
};

const NO_VALUE = '—';

/**
 * The values at one bar, for the legend and the panels' corners (J8): the latest bar, or the one pointed at.
 * Lines have one point per candle, so `index` finds it; the time check guards a line that is shorter.
 */
export function indicatorLegend(layers: IndicatorLayers, index: number, time: number) {
  const valueOf = ({ points }: { points: ChartOverlayLine['points'] }) => {
    const point =
      points[index]?.time === time ? points[index] : points.find((p) => p.time === time);
    return point?.value ?? null;
  };
  const idOf = (key: string) => key.slice(0, key.indexOf('.')) as IndicatorId;

  const groups = new Map<IndicatorId, ChartOverlayLine[]>();
  for (const line of layers.overlays) {
    groups.set(idOf(line.key), [...(groups.get(idOf(line.key)) ?? []), line]);
  }
  const overlays: LegendEntry[] = [...groups].map(([id, lines]) => {
    const format = (value: number) =>
      lines[0].onVolume ? formatVolume(Math.round(value)) : formatNumber(value);
    const entry = {
      id,
      label: indicatorInfo(id).legend,
      color: lines[0].color,
      dashed: !!lines[0].dashed,
    };
    if (id === 'supertrend') {
      // One of the two has a value at each bar: its colour and an arrow say which way, not colour alone.
      const [up, down] = lines.map(valueOf);
      if (up !== null) return { ...entry, color: lines[0].color, value: `▲ ขาขึ้น ${format(up)}` };
      if (down !== null)
        return { ...entry, color: lines[1].color, value: `▼ ขาลง ${format(down)}` };
      return { ...entry, value: NO_VALUE };
    }
    const values = lines.map(valueOf);
    const value = values.every((v) => v === null)
      ? NO_VALUE
      : values.map((v) => (v === null ? NO_VALUE : format(v))).join(' / ');
    return { ...entry, value };
  });

  const panels: PanelTitle[] = layers.panels.map((panel) => {
    // MACD's own line, not its histogram; the others have one line.
    const main = panel.lines.find((line) => !line.histogram) ?? panel.lines[0];
    const value = main && valueOf(main);
    return {
      label: indicatorInfo(panel.key as IndicatorId).legend,
      value: value == null ? NO_VALUE : formatNumber(value),
    };
  });
  return { overlays, panels };
}
