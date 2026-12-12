import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getStock, type StockSearchPage } from '@/lib/api/stocks';
import { STOCKS_SEARCH_KEY } from './useStocksSearch';

export const STOCK_DETAILS_KEY = ['stocks', 'details'];

/** One stock's company, price and changes. `symbol` in capitals, as the API returns it. */
export function useStock(symbol: string) {
  return useQuery({
    queryKey: [...STOCK_DETAILS_KEY, symbol],
    queryFn: ({ signal }) => getStock(symbol, signal),
  });
}

/** The stock as search already showed it, to name it while its page loads. */
export function useSearchedStock(symbol: string) {
  return useQueryClient()
    .getQueriesData<StockSearchPage>({ queryKey: STOCKS_SEARCH_KEY })
    .flatMap(([, page]) => page?.items ?? [])
    .find((stock) => stock.symbol === symbol);
}
