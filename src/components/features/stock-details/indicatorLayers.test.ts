import type { IndicatorSeries } from '@/lib/api/stocks';
import { indicatorLayers, indicatorLegend } from './indicatorLayers';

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

it('gives the values at one bar: lines over the price, Supertrend with its side, panels by their main line', () => {
  const at = (...values: (number | null)[]) =>
    values.map((value, i) => ({ time: 86400 * (i + 1), value }));
  const line = (name: string, values: (number | null)[]) => ({ name, points: at(...values) });
  const layers = indicatorLayers([
    {
      ...series('bb20', []),
      lines: [line('upper', [12, 13]), line('middle', [10, 11]), line('lower', [8, null])],
    },
    { ...series('volumeAvg20', []), lines: [line('average', [1500000, 2500000])] },
    { ...series('supertrend', []), lines: [line('up', [9, null]), line('down', [null, 14])] },
    { ...series('ema200', []), lines: [line('ema', [null, null])] },
    {
      ...series('macd', [], [0]),
      lines: [line('macd', [1.5, -2.25]), line('signal', [1, 1]), line('histogram', [0.5, -3.25])],
    },
  ]);

  const first = indicatorLegend(layers, 0, 86400);
  expect(first.overlays.map(({ label, value }) => [label, value])).toEqual([
    ['BB 20, 2', '12.00 / 10.00 / 8.00'],
    ['Volume เฉลี่ย 20', '1.5M'],
    ['Supertrend', '▲ ขาขึ้น 9.00'],
    ['EMA 200', '—'],
  ]);
  expect(first.panels).toEqual([{ label: 'MACD 12, 26, 9', value: '1.50' }]);

  const second = indicatorLegend(layers, 1, 86400 * 2);
  expect(second.overlays[0].value).toBe('13.00 / 11.00 / —');
  expect(second.overlays[2]).toMatchObject({ value: '▼ ขาลง 14.00', color: 'error-700' });
  expect(second.panels[0].value).toBe('−2.25');
});
