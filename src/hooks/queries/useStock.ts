import { useQuery } from '@tanstack/react-query';
import { getStock } from '@/lib/api/stocks';

export const STOCK_DETAILS_KEY = ['stocks', 'details'];

/** One stock's company, price and changes. `symbol` in capitals, as the API returns it. */
export function useStock(symbol: string) {
  return useQuery({
    queryKey: [...STOCK_DETAILS_KEY, symbol],
    queryFn: ({ signal }) => getStock(symbol, signal),
  });
}
