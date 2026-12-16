import type { IndicatorSeries } from '@/lib/api/stocks';
import { indicatorLayers } from './indicatorLayers';

const points = [{ time: 86400, value: 1 }];
const series = (id: string, names: string[], levels: number[] = []): IndicatorSeries => ({
  id,
  placement: 'overlay',
  levels,
  zone: null,
  lines: names.map((name) => ({ name, points })),
});

it('puts lines over the price, the volume average on the volume, and Bollinger with its band', () => {
  const { overlays, bands, panels } = indicatorLayers([
    series('ema200', ['ema']),
    series('volumeAvg20', ['average']),
    series('bb20', ['upper', 'middle', 'lower']),
  ]);
  expect(overlays.map(({ key, dashed, onVolume }) => [key, dashed, onVolume])).toEqual([
    ['ema200.ema', true, false],
    ['volumeAvg20.average', false, true],
    ['bb20.upper', false, false],
    ['bb20.middle', true, false],
    ['bb20.lower', false, false],
  ]);
  expect(bands).toEqual([
    { key: 'bb20', upper: points, lower: points, color: 'info-100', opacity: 0.55 },
  ]);
  expect(panels).toEqual([]);
});

it('gives each panel its levels from the API, and its scale and band from the catalog', () => {
  const { panels, overlays } = indicatorLayers([
    series('macd', ['macd', 'signal', 'histogram'], [0]),
    series('rsi14', ['rsi'], [30, 70]),
  ]);
  expect(overlays).toEqual([]);
  // In the order asked; the histogram first so the lines sit on it.
  expect(panels.map(({ key, levels }) => [key, levels])).toEqual([
    ['macd', [0]],
    ['rsi14', [30, 70]],
  ]);
  expect(panels[0].lines.map(({ key }) => key)).toEqual([
    'macd.histogram',
    'macd.macd',
    'macd.signal',
  ]);
  expect(panels[0].lines[0]).toMatchObject({ histogram: { up: 'success-300', down: 'error-300' } });
  expect(panels[1]).toMatchObject({
    scale: { min: 0, max: 100 },
    band: { from: 30, to: 70, color: 'primary-50' },
  });
});

it('skips an indicator it does not know, and a line the API left out is empty', () => {
  const { overlays } = indicatorLayers([
    series('ichimoku', ['tenkan']),
    series('supertrend', ['up']),
  ]);
  expect(overlays.map(({ key, points: linePoints }) => [key, linePoints.length])).toEqual([
    ['supertrend.up', 1],
    ['supertrend.down', 0],
  ]);
});
