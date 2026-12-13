import { act, waitFor } from '@testing-library/react';
import { getWatchlist } from '@/lib/api/watchlist';
import { renderHookWithQuery } from '@/test/renderWithQuery';
import { makeWatchlistItem, makeWatchlistPage } from '@/test/stocks';
import { useWatchlist, WATCHLIST_KEY } from './useWatchlist';

jest.mock('@/lib/api/watchlist', () => ({ getWatchlist: jest.fn() }));
const get = jest.mocked(getWatchlist);

const source = { provider: 'alpaca', asOfTime: '2026-12-14T15:00:00Z' } as const;

/** Every page has one stock: page 1 is S1, page 2 is S2. */
function servePages(totalPages: number, delayed = false) {
  get.mockImplementation(async (page) =>
    makeWatchlistPage([makeWatchlistItem(`S${page}`)], {
      page,
      totalPages,
      source: { ...source, delayed },
    }),
  );
}

beforeEach(() => get.mockReset());
afterEach(() => jest.useRealTimers());

it('loads page after page and stops at the last one', async () => {
  servePages(2);
  const { result } = renderHookWithQuery(() => useWatchlist());
  await waitFor(() => expect(result.current.hasNextPage).toBe(true));
  await act(async () => void (await result.current.fetchNextPage()));
  await waitFor(() => expect(result.current.hasNextPage).toBe(false));
  const symbols = result.current.data?.pages.flatMap(({ items }) =>
    items.map(({ symbol }) => symbol),
  );
  expect(symbols).toEqual(['S1', 'S2']);
});

it('has no next page when the list is empty', async () => {
  get.mockResolvedValue(makeWatchlistPage([], { totalPages: 0 }));
  const { result } = renderHookWithQuery(() => useWatchlist());
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.hasNextPage).toBe(false);
});

it('reloads every loaded page after a change', async () => {
  servePages(2);
  const { result, queryClient } = renderHookWithQuery(() => useWatchlist());
  await waitFor(() => expect(result.current.hasNextPage).toBe(true));
  await act(async () => void (await result.current.fetchNextPage()));
  get.mockClear();
  await act(() => queryClient.invalidateQueries({ queryKey: WATCHLIST_KEY }));
  expect(get.mock.calls.map(([page]) => page)).toEqual([1, 2]);
});

it.each([
  { name: 'refreshes every 60 seconds while stocks trade', delayed: true, calls: 2 },
  { name: 'does not refresh when nothing trades', delayed: false, calls: 1 },
])('$name', async ({ delayed, calls }) => {
  jest.useFakeTimers();
  servePages(1, delayed);
  renderHookWithQuery(() => useWatchlist());
  await act(() => jest.advanceTimersByTimeAsync(59000));
  expect(get).toHaveBeenCalledTimes(1);
  await act(() => jest.advanceTimersByTimeAsync(2000));
  expect(get).toHaveBeenCalledTimes(calls);
});
