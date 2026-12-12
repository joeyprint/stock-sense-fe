import { apiFetch } from './client';
import type { components } from './schema';

export type StockSearchItem = components['schemas']['SearchItem'];
export type StockSearchPage = NonNullable<components['schemas']['SearchEnvelope']['data']>;

/** The API rejects longer queries (400 TOO_LONG). */
export const MAX_QUERY_LENGTH = 50;

/** Best 10 matches by ticker or company name, best first. `query` must not be blank. */
export function searchStocks(query: string, signal?: AbortSignal) {
  return apiFetch<StockSearchPage>(`/stocks/search?${new URLSearchParams({ query })}`, { signal });
}
