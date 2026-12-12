import { act, renderHook, waitFor } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { searchStocks } from '@/lib/api/stocks';
import { makeTestQueryClient } from '@/test/renderWithQuery';
import { useStocksSearch } from './useStocksSearch';

jest.mock('@/lib/api/stocks', () => ({ searchStocks: jest.fn() }));
const search = jest.mocked(searchStocks);

const NVDA = {
  symbol: 'NVDA',
  name: 'NVIDIA Corporation Common Stock',
  exchange: 'NASDAQ',
  type: 'unknown' as const,
  inWatchlist: false,
};
const page = { items: [NVDA], page: 1, pageSize: 10, total: 1, totalPages: 1 };

function renderSearch(typed = '') {
  const client = makeTestQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
  return renderHook((query: string) => useStocksSearch(query), { wrapper, initialProps: typed });
}

beforeEach(() => {
  jest.useFakeTimers();
  search.mockReset().mockResolvedValue(page);
});
afterEach(() => jest.useRealTimers());

it('asks the API once, 250 ms after the last key', async () => {
  const { result, rerender } = renderSearch();
  expect(result.current.status).toBe('idle');
  rerender('n');
  act(() => jest.advanceTimersByTime(200));
  rerender(' nv ');
  expect(result.current.status).toBe('loading');
  act(() => jest.advanceTimersByTime(249));
  expect(search).not.toHaveBeenCalled();

  act(() => jest.advanceTimersByTime(1));
  await waitFor(() => expect(result.current.status).toBe('success'));
  expect(search).toHaveBeenCalledTimes(1);
  expect(search).toHaveBeenCalledWith('nv', expect.any(AbortSignal));
  expect(result.current.results).toEqual([NVDA]);
});

it('drops the old results as soon as the query changes', async () => {
  const { result, rerender } = renderSearch('nv');
  await waitFor(() => expect(result.current.status).toBe('success'));
  rerender('nvx');
  expect(result.current).toMatchObject({ status: 'loading', results: [] });
});

it('never asks for blank text', () => {
  const { result } = renderSearch('   ');
  act(() => jest.advanceTimersByTime(1000));
  expect(result.current.status).toBe('idle');
  expect(search).not.toHaveBeenCalled();
});

it('reports an error and can retry', async () => {
  search.mockRejectedValueOnce(new Error('down'));
  const { result } = renderSearch('nv');
  await waitFor(() => expect(result.current.status).toBe('error'));
  act(() => result.current.retry());
  await waitFor(() => expect(result.current.status).toBe('success'));
});
