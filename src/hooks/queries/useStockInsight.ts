import { useQuery } from '@tanstack/react-query';
import { getStockInsight } from '@/lib/api/insights';

/** One stock's AI insight, loaded apart from its details. `data` null means show no card. */
export function useStockInsight(symbol: string) {
  return useQuery({
    queryKey: ['stocks', 'insight', symbol],
    queryFn: ({ signal }) => getStockInsight(symbol, signal),
  });
}
