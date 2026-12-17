import { act, render, screen, waitFor } from '@testing-library/react';
import { Toaster } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import type { StockDetails, StockSearchPage } from '@/lib/api/stocks';
import { addToWatchlist, removeFromWatchlist } from '@/lib/api/watchlist';
import { makeTestQueryClient, renderHookWithQuery } from '@/test/renderWithQuery';
import { makeSearchPage, makeStock, makeStockDetails } from '@/test/stocks';
import { STOCK_DETAILS_KEY } from './useStock';
import { STOCKS_SEARCH_KEY } from './useStocksSearch';
import { useToggleWatchlist } from './useToggleWatchlist';
import { INSIGHTS_KEY } from './useInsights';
import { WATCHLIST_KEY } from './useWatchlist';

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
  queryClient.setQueryData([...STOCK_DETAILS_KEY, 'NVDA'], makeStockDetails('NVDA'));
  const invalidate = jest.spyOn(queryClient, 'invalidateQueries');
  const { result } = renderHookWithQuery(() => useToggleWatchlist(), queryClient);
  render(<Toaster />);
  const stars = (symbol: string) =>
    queryClient
      .getQueriesData<StockSearchPage>({ queryKey: STOCKS_SEARCH_KEY })
      .map(([, page]) => page?.items.find((item) => item.symbol === symbol)?.inWatchlist);
  const toggle = (symbol: string, inWatchlist: boolean) =>
    act(async () => result.current({ symbol, inWatchlist }));
  const detailsStar = () =>
    queryClient.getQueryData<StockDetails>([...STOCK_DETAILS_KEY, 'NVDA'])?.inWatchlist;
  return { toggle, stars, detailsStar, invalidate };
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
  expect(invalidate).toHaveBeenCalledWith({ queryKey: INSIGHTS_KEY });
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
  await waitFor(() => expect(invalidate).toHaveBeenCalledTimes(4));
});

it('keeps the star on the stock page in step, and puts it back if the server refuses', async () => {
  const request = pending();
  add.mockReturnValue(request.promise);
  const { toggle, detailsStar, invalidate } = setup();
  await toggle('AMD', true);
  expect(detailsStar()).toBe(false);
  await request.finish();
  expect(invalidate).toHaveBeenCalledWith({ queryKey: STOCK_DETAILS_KEY });

  add.mockResolvedValue({} as never);
  await toggle('NVDA', true);
  expect(detailsStar()).toBe(true);

  remove.mockRejectedValue(new ApiError(500, 'INTERNAL_ERROR', 'x'));
  await toggle('NVDA', false);
  await waitFor(() => expect(detailsStar()).toBe(true));
});
