import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getCandles, type Candles, type ChartRange } from '@/lib/api/stocks';
import { isOutsideRegularHours } from '@/lib/marketHours';

// 1D shows 09:30–16:00 New York only, like other apps (Joey, 18 Dec); the API also sends pre-market and after-hours.
const regularHoursOnly = (data: Candles): Candles =>
  data.range === '1D'
    ? { ...data, bars: data.bars.filter((bar) => !isOutsideRegularHours(bar.time)) }
    : data;

/** Chart bars, 1D in the regular session only. While a new range loads, `data` is still the last one and `isPlaceholderData` is true. */
export function useCandles(symbol: string, range: ChartRange) {
  return useQuery({
    queryKey: ['stocks', 'candles', symbol, range],
    queryFn: ({ signal }) => getCandles(symbol, range, signal),
    placeholderData: keepPreviousData,
    select: regularHoursOnly,
  });
}
