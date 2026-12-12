import { useMemo, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'stocksense:recent-searches';
const MAX_RECENT = 5;
const listeners = new Set<() => void>();

// Storage can throw (private mode, blocked cookies); search must still work without it.
function readStorage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function parse(stored: string): string[] {
  try {
    const symbols: unknown = JSON.parse(stored);
    if (!Array.isArray(symbols)) return [];
    return symbols.filter((symbol) => typeof symbol === 'string').slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener); // other tabs
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function addRecent(symbol: string) {
  const symbols = [symbol, ...parse(readStorage()).filter((item) => item !== symbol)];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(symbols.slice(0, MAX_RECENT)));
  } catch {
    return;
  }
  listeners.forEach((listener) => listener());
}

/** Tickers opened from search on this device, newest first, 5 at most. */
export function useRecentSearches() {
  const stored = useSyncExternalStore(subscribe, readStorage, () => '');
  const recent = useMemo(() => parse(stored), [stored]);
  return { recent, addRecent };
}
