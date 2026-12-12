import { useLocalStorage } from './useLocalStorage';

const MAX_RECENT = 5;
const NO_SEARCHES: unknown = [];

function toSymbols(stored: unknown): string[] {
  if (!Array.isArray(stored)) return [];
  return stored.filter((symbol) => typeof symbol === 'string').slice(0, MAX_RECENT);
}

/** Tickers opened from search on this device, newest first, 5 at most. */
export function useRecentSearches() {
  const { value, setValue } = useLocalStorage('stocksense:recent-searches', NO_SEARCHES);
  const addRecent = (symbol: string) =>
    setValue((stored: unknown) =>
      [symbol, ...toSymbols(stored).filter((item) => item !== symbol)].slice(0, MAX_RECENT),
    );
  return { recent: toSymbols(value), addRecent };
}
