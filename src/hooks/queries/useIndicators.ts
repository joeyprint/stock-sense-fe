import { skipToken, useQuery } from '@tanstack/react-query';
import { getIndicators, type ChartRange, type Indicators } from '@/lib/api/stocks';
import { isOutsideRegularHours } from '@/lib/marketHours';

// At the times of the 1D bars (useCandles): a point outside them would stretch the time axis.
const regularHoursOnly = (data: Indicators): Indicators =>
  data.range === '1D'
    ? {
        ...data,
        indicators: data.indicators.map((series) => ({
          ...series,
          lines: series.lines.map((line) => ({
            ...line,
            points: line.points.filter((point) => !isOutsideRegularHours(point.time)),
          })),
        })),
      }
    : data;

/**
 * Indicator lines for the chart. Nothing is asked for 1H or with no ids.
 * While other ids load, `data` stays the last answer of the same range; a new range starts empty,
 * so lines never sit on the bars of another range.
 */
export function useIndicators(symbol: string, range: ChartRange, ids: readonly string[]) {
  return useQuery({
    queryKey: ['stocks', 'indicators', symbol, range, ids],
    queryFn:
      range === '1H' || !ids.length
        ? skipToken
        : ({ signal }) => getIndicators(symbol, range, ids, signal),
    placeholderData: (last) => (last?.range === range ? last : undefined),
    select: regularHoursOnly,
  });
}
