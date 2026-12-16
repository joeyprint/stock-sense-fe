import {
  INDICATOR_GROUPS,
  INDICATOR_PRESETS,
  INDICATORS,
  shownIndicators,
  whyUnavailable,
  type IndicatorId,
} from './indicatorCatalog';

// What the API answers (openapi.yaml, IndicatorsEnvelope lines).
const API_LINES: Record<IndicatorId, string[]> = {
  ema20: ['ema'],
  ema50: ['ema'],
  ema200: ['ema'],
  supertrend: ['up', 'down'],
  bb20: ['upper', 'middle', 'lower'],
  vwap: ['vwap'],
  rsi14: ['rsi'],
  macd: ['macd', 'signal', 'histogram'],
  adx14: ['adx'],
  atr14: ['atr'],
  volumeAvg20: ['average'],
};

it('has every indicator of the API once, with a style for each of its lines and a known group', () => {
  expect(INDICATORS.map(({ id }) => id).sort()).toEqual(Object.keys(API_LINES).sort());
  for (const info of INDICATORS) {
    expect(Object.keys(info.lines).sort()).toEqual([...API_LINES[info.id]].sort());
    expect(INDICATOR_GROUPS.map(({ id }) => id)).toContain(info.group);
  }
});

it.each(INDICATOR_PRESETS.map((preset) => ({ name: preset.label, preset })))(
  'preset $name fits the limits on daily ranges',
  ({ preset }) => {
    const picked: IndicatorId[] = [];
    for (const id of preset.ids) {
      expect(whyUnavailable(id, picked, '1Y')).toBeNull();
      picked.push(id);
    }
    expect(shownIndicators(picked, '1Y')).toHaveLength(preset.ids.length);
  },
);

it('asks only for what the range offers, in catalog order', () => {
  const picked: IndicatorId[] = ['rsi14', 'vwap', 'ema50'];
  expect(shownIndicators(picked, '1Y')).toEqual(['ema50', 'rsi14']);
  expect(shownIndicators(picked, '1D')).toEqual(['vwap']);
  expect(shownIndicators(picked, '1H')).toEqual(['vwap']);
});

it.each([
  { name: 'only VWAP on 1H', id: 'ema20', picked: [], range: '1H', reason: 'ช่วง 1H ใช้ได้แค่ VWAP' },
  { name: 'only VWAP on 1D', id: 'rsi14', picked: [], range: '1D', reason: 'ช่วง 1D ใช้ได้แค่ VWAP' },
  {
    name: 'no VWAP on daily ranges',
    id: 'vwap',
    picked: [],
    range: '1M',
    reason: /^ช่วง 1M ใช้ได้แค่ EMA 20/,
  },
  {
    name: 'a third panel',
    id: 'atr14',
    picked: ['rsi14', 'macd'],
    range: '1Y',
    reason: 'แผงใต้กราฟได้สูงสุด 2 แผง',
  },
  {
    name: 'a third overlay set',
    id: 'bb20',
    picked: ['ema20', 'supertrend'],
    range: '6M',
    reason: 'เส้นทับราคาได้สูงสุด 2 ชุด',
  },
] satisfies {
  name: string;
  id: IndicatorId;
  picked: IndicatorId[];
  range: '1H' | '1D' | '1M' | '6M' | '1Y';
  reason: string | RegExp;
}[])('refuses $name', ({ id, picked, range, reason }) => {
  expect(whyUnavailable(id, picked, range)).toMatch(reason);
});

it.each([
  { name: 'another EMA: the three are one set', id: 'ema200', picked: ['ema20', 'supertrend'] },
  { name: 'the volume average: it takes no panel', id: 'volumeAvg20', picked: ['rsi14', 'macd'] },
  { name: 'one already picked, to take it off', id: 'macd', picked: ['rsi14', 'macd'] },
] satisfies { name: string; id: IndicatorId; picked: IndicatorId[] }[])(
  'allows $name',
  ({ id, picked }) => {
    expect(whyUnavailable(id, picked, '1Y')).toBeNull();
  },
);
