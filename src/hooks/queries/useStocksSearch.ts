import { useQuery } from '@tanstack/react-query';
import type { SearchStatus } from '@/components/ui/AutocompletePanel';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { searchStocks } from '@/lib/api/stocks';

export const STOCKS_SEARCH_KEY = ['stocks', 'search'];

/** Stocks matching what is typed. Asks the API once typing stops for 250 ms. */
export function useStocksSearch(typed: string) {
  const query = typed.trim();
  const settledQuery = useDebouncedValue(query, 250);
  const search = useQuery({
    queryKey: [...STOCKS_SEARCH_KEY, settledQuery],
    queryFn: ({ signal }) => searchStocks(settledQuery, signal),
    enabled: settledQuery !== '',
  });

  let status: SearchStatus = 'idle';
  if (query) {
    if (query !== settledQuery || search.isPending) status = 'loading';
    // A failed refresh keeps the results already on screen.
    else status = search.data ? 'success' : 'error';
  }
  // Nothing while typing on: the old results belong to another query, and Enter would open the wrong stock.
  const results = status === 'success' ? (search.data?.items ?? []) : [];
  return { results, status, retry: () => void search.refetch() };
}
