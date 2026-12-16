/** A place on the time axis: a bar, or room for one still to come. */
type Slot = { time: number };

/** The part of the chart on screen, as positions in the list of bars: 0 is the first one. */
export type ChartView = { from: number; to: number };

/** Zooming in stops here: fewer bars than this say nothing about a trend. */
export const MIN_VISIBLE_BARS = 10;

// The library counts both ends, and rounds: a hair under the full range is still the full range.
export const isWholeRange = (view: ChartView, barCount: number) =>
  view.to - view.from + 1 > barCount - 0.5;
const isAtEnd = (view: ChartView, barCount: number) => Math.round(view.to) >= barCount - 1;

/**
 * Where to look after newer bars arrive. Follows the latest bar if it was on screen, otherwise stays
 * on the same times. Null when everything was showing: show everything again.
 */
export function keepView(
  view: ChartView,
  oldBars: readonly Slot[],
  newBars: readonly Slot[],
): ChartView | null {
  if (isWholeRange(view, oldBars.length)) return null;
  const wasAtEnd = isAtEnd(view, oldBars.length);
  // 1H always holds the last hour, so old bars drop off the front and the rest move left.
  const dropped = Math.max(
    oldBars.findIndex((bar) => bar.time === newBars[0].time),
    0,
  );
  const shift = wasAtEnd ? newBars.length - oldBars.length : -dropped;
  return { from: view.from + shift, to: view.to + shift };
}

/**
 * Shows `scale` times as many bars: 0.5 is twice as close. Keeps the latest bar in place if it is on
 * screen, otherwise the middle. The chart itself stops the view at the first and last bar.
 */
export function zoomView(view: ChartView, barCount: number, scale: number): ChartView {
  const shown = view.to - view.from + 1;
  const wanted = Math.min(Math.max(shown * scale, MIN_VISIBLE_BARS), barCount);
  const to = isAtEnd(view, barCount) ? view.to : view.to - (shown - wanted) / 2;
  return { from: to - wanted + 1, to };
}
