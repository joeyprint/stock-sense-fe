import type { ChartBar } from './chartSeries';

/** The part of the chart on screen, as positions in the list of bars: 0 is the first one. */
export type ChartView = { from: number; to: number };

/** Zooming in stops here: fewer bars than this say nothing about a trend. */
export const MIN_VISIBLE_BARS = 10;

// The library counts both ends, and rounds: a hair under the full range is still the full range.
export const isWholeRange = (view: ChartView, barCount: number) =>
  view.to - view.from + 1 > barCount - 0.5;

/**
 * Where to look after newer bars arrive. Follows the latest bar if it was on screen, otherwise stays
 * on the same times. Null when everything was showing: show everything again.
 */
export function keepView(
  view: ChartView,
  oldBars: readonly ChartBar[],
  newBars: readonly ChartBar[],
): ChartView | null {
  if (isWholeRange(view, oldBars.length)) return null;
  const wasAtEnd = Math.round(view.to) >= oldBars.length - 1;
  // 1H always holds the last hour, so old bars drop off the front and the rest move left.
  const dropped = Math.max(
    oldBars.findIndex((bar) => bar.time === newBars[0].time),
    0,
  );
  const shift = wasAtEnd ? newBars.length - oldBars.length : -dropped;
  return { from: view.from + shift, to: view.to + shift };
}
