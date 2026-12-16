import { skipToken, useQuery } from '@tanstack/react-query';
import { getIndicators, type ChartRange } from '@/lib/api/stocks';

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
  });
}
