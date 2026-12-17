import { apiFetch } from './client';
import type { components } from './schema';

export type StockInsight = NonNullable<components['schemas']['StockInsight']>;
export type InsightPage = NonNullable<components['schemas']['InsightPageEnvelope']['data']>;
export type InsightItem = InsightPage['items'][number];

/**
 * Gemini's note on one stock's latest finished day, or null: under 60 days of history, or nothing written yet.
 * The first view of the day can take up to 20 seconds, so never hold the page for it.
 */
export function getStockInsight(symbol: string, signal?: AbortSignal) {
  return apiFetch<StockInsight | null>(`/stocks/${encodeURIComponent(symbol)}/insight`, { signal });
}

/** Watchlist stocks with an insight, most important first; 10 to a page. Never waits for the AI. */
export function getInsights(page: number, signal?: AbortSignal) {
  return apiFetch<InsightPage>(`/insights?page=${page}`, { signal });
}
