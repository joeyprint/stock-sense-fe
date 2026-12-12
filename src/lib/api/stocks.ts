import { apiFetch } from './client';
import type { components } from './schema';

export type StockSearchItem = components['schemas']['SearchItem'];
export type StockSearchPage = NonNullable<components['schemas']['SearchEnvelope']['data']>;

export type StockDetails = NonNullable<components['schemas']['StockDetailsEnvelope']['data']>;
export type Candles = NonNullable<components['schemas']['CandlesEnvelope']['data']>;
export type ChartRange = Candles['range'];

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

/** Bars for one chart range. 503 for 1H/1D when the provider is down and nothing is cached. */
export function getCandles(symbol: string, range: ChartRange, signal?: AbortSignal) {
  const query = new URLSearchParams({ range });
  return apiFetch<Candles>(`/stocks/${encodeURIComponent(symbol)}/candles?${query}`, { signal });
}
