import { useInfiniteQuery } from '@tanstack/react-query';
import { getWatchlist } from '@/lib/api/watchlist';

export const WATCHLIST_KEY = ['watchlist'];

/**
 * The Watchlist, 10 stocks at a time. Refreshing reloads every page loaded so far, because
 * removing a stock moves the later ones up a place.
 */
export function useWatchlist() {
  return useInfiniteQuery({
    queryKey: WATCHLIST_KEY,
    queryFn: ({ pageParam, signal }) => getWatchlist(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: ({ page, totalPages }) => (page < totalPages ? page + 1 : undefined),
    // Prices only move while something trades. The server keeps them for 60 seconds, so asking sooner is pointless.
    refetchInterval: ({ state }) =>
      state.data?.pages.some(({ source }) => source.delayed) ? 60000 : false,
  });
}
