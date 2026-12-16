import type { ChartBand, ChartOverlayLine, ChartPanel } from '@/components/ui/PriceChart';
import type { IndicatorSeries } from '@/lib/api/stocks';
import { INDICATORS } from '@/lib/indicatorCatalog';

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
