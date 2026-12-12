import { act, render, screen, waitFor } from '@testing-library/react';
import { Toaster } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import type { StockSearchPage } from '@/lib/api/stocks';
import { addToWatchlist, removeFromWatchlist } from '@/lib/api/watchlist';
import { makeTestQueryClient, renderHookWithQuery } from '@/test/renderWithQuery';
import { makeSearchPage, makeStock } from '@/test/stocks';
import { STOCKS_SEARCH_KEY } from './useStocksSearch';
import { useToggleWatchlist, WATCHLIST_KEY } from './useToggleWatchlist';

jest.mock('@/lib/api/watchlist', () => ({
  addToWatchlist: jest.fn(),
  removeFromWatchlist: jest.fn(),
}));
const add = jest.mocked(addToWatchlist);
const remove = jest.mocked(removeFromWatchlist);

/** Two cached searches that both list NVDA, off the Watchlist. */
function setup() {
  const queryClient = makeTestQueryClient();
  const stocks = [makeStock('NVDA'), makeStock('AMD')];
  queryClient.setQueryData([...STOCKS_SEARCH_KEY, 'nv'], makeSearchPage(stocks));
  queryClient.setQueryData([...STOCKS_SEARCH_KEY, 'nvidia'], makeSearchPage(stocks));
  const invalidate = jest.spyOn(queryClient, 'invalidateQueries');
  const { result } = renderHookWithQuery(() => useToggleWatchlist(), queryClient);
  render(<Toaster />);
  const stars = (symbol: string) =>
    queryClient
      .getQueriesData<StockSearchPage>({ queryKey: STOCKS_SEARCH_KEY })
      .map(([, page]) => page?.items.find((item) => item.symbol === symbol)?.inWatchlist);
  const toggle = (symbol: string, inWatchlist: boolean) =>
    act(async () => result.current({ symbol, inWatchlist }));
  return { toggle, stars, invalidate };
}

/** A request the test finishes by hand. */
function pending() {
  let finish = () => {};
  const promise = new Promise<never>((resolve) => {
    finish = () => resolve(undefined as never);
  });
  return { promise, finish: () => act(async () => finish()) };
}

beforeEach(() => {
  add.mockReset();
  remove.mockReset();
});

it('fills the star everywhere before the server answers, then refreshes', async () => {
  const request = pending();
  add.mockReturnValue(request.promise);
  const { toggle, stars, invalidate } = setup();
  await toggle('NVDA', true);
  expect(stars('NVDA')).toEqual([true, true]);
  expect(stars('AMD')).toEqual([false, false]);
  expect(invalidate).not.toHaveBeenCalled();

  await request.finish();
  expect(await screen.findByText('เพิ่ม NVDA เข้า Watchlist')).toBeInTheDocument();
  expect(invalidate).toHaveBeenCalledWith({ queryKey: STOCKS_SEARCH_KEY });
  expect(invalidate).toHaveBeenCalledWith({ queryKey: WATCHLIST_KEY });
});

it.each([
  {
    name: 'the list is full',
    error: new ApiError(409, 'WATCHLIST_FULL', 'full'),
    message: 'Watchlist ครบ 50 ตัวแล้ว ลบตัวอื่นก่อนเพิ่มใหม่',
  },
  {
    name: 'the server is down',
    error: new ApiError(0, 'NETWORK_ERROR', 'down'),
    message: 'เพิ่ม NVDA ไม่สำเร็จ ลองใหม่อีกครั้ง',
  },
])('empties the star again and says why when $name', async ({ error, message }) => {
  add.mockRejectedValue(error);
  const { toggle, stars } = setup();
  await toggle('NVDA', true);
  expect(await screen.findByText(message)).toBeInTheDocument();
  expect(stars('NVDA')).toEqual([false, false]);
});

it('sends quick taps one at a time in order, and refreshes once at the end', async () => {
  const adding = pending();
  const removing = pending();
  add.mockReturnValue(adding.promise);
  remove.mockReturnValue(removing.promise);
  const { toggle, stars, invalidate } = setup();
  await toggle('NVDA', true);
  await toggle('NVDA', false);
  expect(stars('NVDA')).toEqual([false, false]);
  expect(remove).not.toHaveBeenCalled();

  await adding.finish();
  await waitFor(() => expect(remove).toHaveBeenCalledWith('NVDA'));
  expect(stars('NVDA')).toEqual([false, false]);
  expect(invalidate).not.toHaveBeenCalled();

  await removing.finish();
  await waitFor(() => expect(invalidate).toHaveBeenCalledTimes(2));
});
