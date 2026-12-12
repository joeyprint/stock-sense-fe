import type { Candles, ChartRange, StockDetails } from '@/lib/api/stocks';

export type Change = { amount: number; percent: number };

/** How far the price moved over a range, or null when there is nothing to compare with. */
export function rangeChange(
  range: ChartRange,
  stock: StockDetails | undefined,
  candles: Candles | undefined,
): Change | null {
  // The API has no 1H change, so it comes from the bars on the chart.
  if (range === '1H') {
    if (candles?.range !== '1H' || candles.bars.length === 0) return null;
    const start = candles.bars[0].open;
    const amount = candles.bars[candles.bars.length - 1].close - start;
    return { amount, percent: (amount / start) * 100 };
  }
  const { amount, percent } = stock?.changes.find((change) => change.range === range) ?? {};
  return amount != null && percent != null ? { amount, percent } : null;
}
