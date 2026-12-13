import { apiFetch } from './client';
import type { components } from './schema';

export type WatchlistItem = components['schemas']['WatchlistItem'];
export type WatchlistPage = NonNullable<components['schemas']['WatchlistPageEnvelope']['data']>;

/** One page of 10 in the user's order, with prices. A page past the end has no items. */
export function getWatchlist(page: number, signal?: AbortSignal) {
  return apiFetch<WatchlistPage>(`/watchlist?page=${page}`, { signal });
}

/** Adds to the end of the list; adding one that is already there is fine. 409 WATCHLIST_FULL at 50 stocks. */
export function addToWatchlist(symbol: string) {
  return apiFetch<WatchlistItem>('/watchlist', { method: 'POST', body: { symbol } });
}

/** Removing one that isn't there is fine. */
export function removeFromWatchlist(symbol: string) {
  return apiFetch<void>(`/watchlist/${encodeURIComponent(symbol)}`, { method: 'DELETE' });
}
