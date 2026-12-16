import type { ChartRange } from '@/lib/api/stocks';

// Every indicator the API offers, in one place: the picker (J6 · 1), the chart and its legend (J8 · สเปก),
// the "?" panel and the lessons all read from here. A new indicator = one entry here + one lesson.

export type IndicatorId =
  | 'ema20'
  | 'ema50'
  | 'ema200'
  | 'supertrend'
  | 'bb20'
  | 'vwap'
  | 'volumeAvg20'
  | 'rsi14'
  | 'macd'
  | 'adx14'
  | 'atr14';

/** A colour token of globals.css, without `--color-`. */
type Token = `${'primary' | 'secondary' | 'success' | 'error' | 'info' | 'gray'}-${number}`;

export type LineStyle = {
  color: Token;
  width: number;
  /** Dash and gap in px. */
  dash?: [number, number];
  /** Bars from 0, coloured by sign (MACD histogram). */
  histogram?: { up: Token; down: Token };
};

export type IndicatorInfo = {
  id: IndicatorId;
  /** In the picker and the chips. */
  name: string;
  /** In the legend and the panel title, with the settings. */
  legend: string;
  group: IndicatorGroupId;
  /** overlay: on the price · volume: over the volume bars, takes no panel · panel: its own panel below. */
  placement: 'overlay' | 'volume' | 'panel';
  /** Overlays of one set count as one of the two allowed (the three EMAs). */
  overlaySet?: string;
  /** Chart ranges the API computes it for. */
  ranges: readonly ChartRange[];
  /** By the API's line name. */
  lines: Record<string, LineStyle>;
  /** Between two lines, drawn before the candles. */
  fill?: { from: string; to: string; color: Token; opacity: number };
  /** Panel: fixed scale and a shaded band between two levels. */
  scale?: { min: number; max: number };
  band?: { from: number; to: number; color: Token };
  /** Level lines come from the API; this is how they look. */
  levelColor?: Token;
};

const DAILY: readonly ChartRange[] = ['1M', '6M', '1Y', 'YTD'];

export type IndicatorGroupId = 'trend' | 'strength' | 'momentum' | 'volatility' | 'volume';

export const INDICATOR_GROUPS: { id: IndicatorGroupId; label: string }[] = [
  { id: 'trend', label: 'แนวโน้มไปทางไหน' },
  { id: 'strength', label: 'แนวโน้มแรงไหม' },
  { id: 'momentum', label: 'ร้อนเกินไปไหม' },
  { id: 'volatility', label: 'แกว่งแค่ไหน' },
  { id: 'volume', label: 'มีคนเล่นจริงไหม' },
];

const ema = (id: IndicatorId, period: number, line: LineStyle): IndicatorInfo => ({
  id,
  name: `EMA ${period}`,
  legend: `EMA ${period}`,
  group: 'trend',
  placement: 'overlay',
  overlaySet: 'ema',
  ranges: DAILY,
  lines: { ema: line },
});

/** In the picker's order. Colours, widths and dashes from J8 · สเปก. */
export const INDICATORS: IndicatorInfo[] = [
  ema('ema20', 20, { color: 'secondary-600', width: 2 }),
  ema('ema50', 50, { color: 'primary-700', width: 2 }),
  ema('ema200', 200, { color: 'info-800', width: 2, dash: [6, 4] }),
  {
    id: 'supertrend',
    name: 'Supertrend',
    legend: 'Supertrend',
    group: 'trend',
    placement: 'overlay',
    ranges: DAILY,
    // Thicker than a wick. The legend also says ▲ ขาขึ้น / ▼ ขาลง, so colour is not the only cue.
    lines: { up: { color: 'success-700', width: 2.5 }, down: { color: 'error-700', width: 2.5 } },
  },
  {
    id: 'adx14',
    name: 'ADX',
    legend: 'ADX 14',
    group: 'strength',
    placement: 'panel',
    ranges: DAILY,
    lines: { adx: { color: 'primary-700', width: 2 } },
    levelColor: 'gray-500',
  },
  {
    id: 'rsi14',
    name: 'RSI',
    legend: 'RSI 14',
    group: 'momentum',
    placement: 'panel',
    ranges: DAILY,
    lines: { rsi: { color: 'primary-700', width: 2 } },
    scale: { min: 0, max: 100 },
    band: { from: 30, to: 70, color: 'primary-50' },
    levelColor: 'gray-500',
  },
  {
    id: 'macd',
    name: 'MACD',
    legend: 'MACD 12, 26, 9',
    group: 'momentum',
    placement: 'panel',
    ranges: DAILY,
    // Histogram in the volume bars' colours.
    lines: {
      histogram: {
        color: 'success-300',
        width: 1,
        histogram: { up: 'success-300', down: 'error-300' },
      },
      macd: { color: 'primary-700', width: 2 },
      signal: { color: 'secondary-600', width: 2 },
    },
    levelColor: 'gray-500',
  },
  {
    id: 'bb20',
    name: 'Bollinger',
    legend: 'BB 20, 2',
    group: 'volatility',
    placement: 'overlay',
    ranges: DAILY,
    lines: {
      upper: { color: 'info-600', width: 1.5 },
      middle: { color: 'info-600', width: 1.5, dash: [4, 3] },
      lower: { color: 'info-600', width: 1.5 },
    },
    fill: { from: 'upper', to: 'lower', color: 'info-100', opacity: 0.55 },
  },
  {
    id: 'atr14',
    name: 'ATR',
    legend: 'ATR 14',
    group: 'volatility',
    placement: 'panel',
    ranges: DAILY,
    lines: { atr: { color: 'info-700', width: 2 } },
  },
  {
    id: 'volumeAvg20',
    name: 'Volume',
    legend: 'Volume เฉลี่ย 20',
    group: 'volume',
    placement: 'volume',
    ranges: DAILY,
    lines: { average: { color: 'secondary-600', width: 2 } },
  },
  {
    id: 'vwap',
    name: 'VWAP',
    legend: 'VWAP',
    group: 'volume',
    placement: 'overlay',
    // shortcut: the API answers 400 for 1H until the BE adds it (after B13, Joey 16 Dec), so no line shows there yet.
    ranges: ['1H', '1D'],
    lines: { vwap: { color: 'secondary-700', width: 2, dash: [5, 3] } },
  },
];

const BY_ID = new Map(INDICATORS.map((info) => [info.id, info]));
export const indicatorInfo = (id: IndicatorId) => BY_ID.get(id)!;

/** J6 · 1 ชุดตั้งต้น. Each fits the limits below. */
export const INDICATOR_PRESETS: { id: string; label: string; ids: IndicatorId[] }[] = [
  { id: 'starter', label: 'มือใหม่ / DCA', ids: ['ema50', 'ema200', 'rsi14', 'volumeAvg20'] },
  {
    id: 'trend',
    label: 'ตามเทรนด์',
    ids: ['ema20', 'ema50', 'ema200', 'supertrend', 'adx14', 'macd'],
  },
  { id: 'shortTerm', label: 'ระยะสั้น', ids: ['ema20', 'bb20', 'rsi14', 'macd'] },
];

export const MAX_OVERLAY_SETS = 2;
export const MAX_PANELS = 2;

/** Of the picked ids, the ones this range can show, in catalog order: what to ask the API for. */
export function shownIndicators(picked: readonly IndicatorId[], range: ChartRange) {
  return INDICATORS.filter((info) => picked.includes(info.id) && info.ranges.includes(range)).map(
    ({ id }) => id,
  );
}

/** Why `id` cannot be picked now, for the disabled button; null when it can (or is picked already). */
export function whyUnavailable(id: IndicatorId, picked: readonly IndicatorId[], range: ChartRange) {
  const info = indicatorInfo(id);
  if (!info.ranges.includes(range)) {
    const offered = INDICATORS.filter((x) => x.ranges.includes(range)).map((x) => x.name);
    return offered.length
      ? `ช่วง ${range} ใช้ได้แค่ ${offered.join(', ')}`
      : `ช่วง ${range} ยังไม่มี Indicator`;
  }
  if (picked.includes(id)) return null;

  // Limits count only what this range shows, so VWAP on 1D never takes a slot on 1Y.
  const shown = shownIndicators(picked, range).map(indicatorInfo);
  if (
    info.placement === 'panel' &&
    shown.filter((x) => x.placement === 'panel').length >= MAX_PANELS
  ) {
    return `แผงใต้กราฟได้สูงสุด ${MAX_PANELS} แผง`;
  }
  if (info.placement === 'overlay') {
    const sets = new Set(
      shown.filter((x) => x.placement === 'overlay').map((x) => x.overlaySet ?? x.id),
    );
    if (!sets.has(info.overlaySet ?? info.id) && sets.size >= MAX_OVERLAY_SETS) {
      return `เส้นทับราคาได้สูงสุด ${MAX_OVERLAY_SETS} ชุด`;
    }
  }
  return null;
}
