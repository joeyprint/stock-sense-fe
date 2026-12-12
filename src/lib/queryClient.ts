import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './api/client';

/** Retry once on network/5xx failures; never on 4xx (404, 409 WATCHLIST_FULL…): repeating cannot change the answer. */
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false;
  return failureCount < 1;
}

/** The API may be on this machine or network, so try even when the browser says it is offline: a clear error beats waiting forever. */
const networkMode = 'always';

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // 30 s: switching screens reuses data; screens that need fresher data (watchlist, 60 s polling) set their own.
      queries: { staleTime: 30000, retry: shouldRetry, networkMode },
      mutations: { retry: false, networkMode },
    },
  });
}
