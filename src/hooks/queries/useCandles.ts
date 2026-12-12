import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getCandles, type ChartRange } from '@/lib/api/stocks';

/** Chart bars. While a new range loads, `data` is still the last one and `isPlaceholderData` is true. */
export function useCandles(symbol: string, range: ChartRange) {
  return useQuery({
    queryKey: ['stocks', 'candles', symbol, range],
    queryFn: ({ signal }) => getCandles(symbol, range, signal),
    placeholderData: keepPreviousData,
  });
}
