import type { ChartBand, ChartBar, ChartOverlayLine, ChartPanel } from '@/components/ui/PriceChart';

export const CHART_RANGES = ['1H', '1D', '1M', '6M', '1Y', 'YTD'] as const;
export type ChartRange = (typeof CHART_RANGES)[number];

// Bar count and spacing per range, as the API sends them (intervalMinutes 1 / 5 / 1440).
const RANGE_SHAPE: Record<ChartRange, { count: number; stepSeconds: number }> = {
  '1H': { count: 60, stepSeconds: 60 },
  '1D': { count: 180, stepSeconds: 300 },
  '1M': { count: 21, stepSeconds: 86400 },
  '6M': { count: 126, stepSeconds: 86400 },
  '1Y': { count: 252, stepSeconds: 86400 },
  YTD: { count: 230, stepSeconds: 86400 },
};

const END_TIME = 1797033600; // 2026-12-12 00:00 UTC, fixed so screenshots do not change

/** Made-up random walk for the library: same seed, same bars. trend > 0 drifts up, < 0 down. */
export function sampleBars(range: ChartRange, trend = 1, seed = 7): ChartBar[] {
  const { count, stepSeconds } = RANGE_SHAPE[range];
  let state = seed;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const swing = stepSeconds < 86400 ? 0.25 : 1.5; // minute bars move far less than daily bars
  let close = 140;
  return Array.from({ length: count }, (_, index) => {
    const open = close;
    // Drift is spread over the bars so every range ends a few percent away from where it started.
    close = Math.max(1, open + (random() - 0.5) * swing + (trend * 4) / count);
    const spread = random() * swing * 0.8;
    return {
      time: END_TIME - (count - 1 - index) * stepSeconds,
      open: round(open),
      high: round(Math.max(open, close) + spread),
      low: round(Math.min(open, close) - spread),
      close: round(close),
      volume: Math.round(1000 + random() * 9000),
    };
  });
}

const round = (value: number) => Math.round(value * 100) / 100;

/** Averages and a ±2 deviation band over sample bars, to show `overlays` and `bands` (not real indicators). */
export function sampleOverlays(bars: readonly ChartBar[]) {
  const average = (period: number, index: number) => {
    if (index < period - 1) return null;
    const closes = bars.slice(index - period + 1, index + 1).map((bar) => bar.close);
    return closes.reduce((sum, close) => sum + close, 0) / period;
  };
  const deviation = (index: number) => {
    const mean = average(20, index);
    if (mean === null) return null;
    const closes = bars.slice(index - 19, index + 1).map((bar) => bar.close);
    return Math.sqrt(closes.reduce((sum, close) => sum + (close - mean) ** 2, 0) / 20);
  };
  const line = (offset: (index: number) => number | null) =>
    bars.map((bar, index) => ({ time: bar.time, value: offset(index) }));
  const shifted = (sign: number) =>
    line((index) => {
      const mean = average(20, index);
      const spread = deviation(index);
      return mean === null || spread === null ? null : mean + sign * 2 * spread;
    });
  const overlays: ChartOverlayLine[] = [
    { key: 'upper', points: shifted(1), color: 'info-600', width: 1.5 },
    { key: 'lower', points: shifted(-1), color: 'info-600', width: 1.5 },
    { key: 'slow', points: line((index) => average(50, index)), color: 'primary-700', width: 2 },
    {
      key: 'fast',
      points: line((index) => average(20, index)),
      color: 'secondary-600',
      width: 2,
      dashed: true,
    },
  ];
  const bands: ChartBand[] = [
    { key: 'band', upper: shifted(1), lower: shifted(-1), color: 'info-100', opacity: 0.55 },
  ];
  return { overlays, bands };
}

/** An RSI-like 0–100 line and a MACD-like histogram over sample bars, to show `panels` (not real indicators). */
export function samplePanels(bars: readonly ChartBar[]): ChartPanel[] {
  const change = (index: number) => (index ? bars[index].close - bars[index - 1].close : 0);
  const strength = bars.map((bar, index) => {
    if (index < 14) return { time: bar.time, value: null };
    const moves = Array.from({ length: 14 }, (_, back) => change(index - back));
    const up = moves.filter((move) => move > 0).reduce((sum, move) => sum + move, 0);
    const down = -moves.filter((move) => move < 0).reduce((sum, move) => sum + move, 0);
    return { time: bar.time, value: up + down ? (100 * up) / (up + down) : 50 };
  });
  const average = (period: number, index: number) =>
    bars.slice(index - period + 1, index + 1).reduce((sum, bar) => sum + bar.close, 0) / period;
  const gap = bars.map((bar, index) => ({
    time: bar.time,
    value: index < 25 ? null : average(12, index) - average(26, index),
  }));
  return [
    {
      key: 'strength',
      lines: [{ key: 'line', points: strength, color: 'primary-700', width: 2 }],
      scale: { min: 0, max: 100 },
      levels: [30, 70],
      levelColor: 'gray-500',
      band: { from: 30, to: 70, color: 'primary-50' },
    },
    {
      key: 'gap',
      lines: [
        {
          key: 'columns',
          points: gap,
          color: 'success-300',
          width: 1,
          histogram: { up: 'success-300', down: 'error-300' },
        },
        { key: 'line', points: gap, color: 'primary-700', width: 2 },
      ],
      levels: [0],
      levelColor: 'gray-500',
    },
  ];
}
