import type { ChartBar } from '@/components/ui/PriceChart';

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
