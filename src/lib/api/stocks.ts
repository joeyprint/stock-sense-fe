import { apiFetch } from './client';
import type { components } from './schema';

export type StockSearchItem = components['schemas']['SearchItem'];
export type StockSearchPage = NonNullable<components['schemas']['SearchEnvelope']['data']>;

export type StockDetails = NonNullable<components['schemas']['StockDetailsEnvelope']['data']>;

/** The API rejects longer queries (400 TOO_LONG). */
export const MAX_QUERY_LENGTH = 50;

/** Best 10 matches by ticker or company name, best first. `query` must not be blank. */
export function searchStocks(query: string, signal?: AbortSignal) {
  return apiFetch<StockSearchPage>(`/stocks/search?${new URLSearchParams({ query })}`, { signal });
}

/** Company, latest price, % change per range and market hours. 404 when no active stock has this ticker. */
export function getStock(symbol: string, signal?: AbortSignal) {
  return apiFetch<StockDetails>(`/stocks/${encodeURIComponent(symbol)}`, { signal });
}
