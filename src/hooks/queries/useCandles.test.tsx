import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { ApiError } from '@/lib/api/client';
import { getCandles, type ChartRange } from '@/lib/api/stocks';
import { makeTestQueryClient } from '@/test/renderWithQuery';
import { makeCandles } from '@/test/stocks';
import { useCandles } from './useCandles';

jest.mock('@/lib/api/stocks', () => ({ getCandles: jest.fn() }));
const get = jest.mocked(getCandles);

function setup() {
  const queryClient = makeTestQueryClient();
  return renderHook(({ range }: { range: ChartRange }) => useCandles('NVDA', range), {
    initialProps: { range: '1M' },
    wrapper: ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
  });
}

it('keeps the last chart until the next range arrives', async () => {
  get.mockImplementation(async (_, range) => makeCandles(range));
  const { result, rerender } = setup();
  await waitFor(() => expect(result.current.data?.range).toBe('1M'));

  rerender({ range: '1D' });
  expect(result.current.data?.range).toBe('1M');
  expect(result.current.isPlaceholderData).toBe(true);
  await waitFor(() => expect(result.current.data?.range).toBe('1D'));
  expect(get).toHaveBeenLastCalledWith('NVDA', '1D', expect.any(AbortSignal));
});

it('does not pass the last chart off as the range that failed', async () => {
  get.mockImplementation(async (_, range) => {
    if (range === '1H') throw new ApiError(503, 'SERVICE_UNAVAILABLE', 'x');
    return makeCandles(range);
  });
  const { result, rerender } = setup();
  await waitFor(() => expect(result.current.data?.range).toBe('1M'));
  rerender({ range: '1H' });
  await waitFor(() => expect(result.current.isError).toBe(true));
  expect(result.current.data).toBeUndefined();
});

it('keeps 1D to 09:30–16:00 New York, and other ranges whole', async () => {
  // 09:25, 09:30, 15:55 and 16:00 New York, 11 Dec (UTC−5).
  const at = (hour: number, minute: number) => Date.UTC(2026, 11, 11, hour, minute) / 1000;
  const times = [at(14, 25), at(14, 30), at(20, 55), at(21, 0)];
  const bars = times.map((time) => ({ time, open: 1, high: 1, low: 1, close: 1, volume: 1 }));
  get.mockImplementation(async (_, range) => makeCandles(range, { bars }));
  const { result, rerender } = setup();
  await waitFor(() => expect(result.current.data?.bars).toHaveLength(4));

  rerender({ range: '1D' });
  await waitFor(() => expect(result.current.data?.range).toBe('1D'));
  expect(result.current.data?.bars.map(({ time }) => time)).toEqual([at(14, 30), at(20, 55)]);
});
