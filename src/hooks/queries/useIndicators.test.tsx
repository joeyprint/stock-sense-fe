import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { getIndicators, type ChartRange } from '@/lib/api/stocks';
import { makeTestQueryClient } from '@/test/renderWithQuery';
import { makeIndicators } from '@/test/stocks';
import { useIndicators } from './useIndicators';

jest.mock('@/lib/api/stocks', () => ({ getIndicators: jest.fn() }));
const get = jest.mocked(getIndicators);
get.mockImplementation(async (_, range, ids) => makeIndicators(range, [...ids]));

type Props = { range: ChartRange; ids: string[] };

function setup(initialProps: Props) {
  const queryClient = makeTestQueryClient();
  return renderHook(({ range, ids }: Props) => useIndicators('NVDA', range, ids), {
    initialProps,
    wrapper: ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
  });
}

const ids = (data?: { indicators: { id: string }[] }) => data?.indicators.map(({ id }) => id);

it('keeps the lines it has while more ids load', async () => {
  const { result, rerender } = setup({ range: '1Y', ids: ['ema20'] });
  await waitFor(() => expect(ids(result.current.data)).toEqual(['ema20']));

  rerender({ range: '1Y', ids: ['ema20', 'rsi14'] });
  expect(ids(result.current.data)).toEqual(['ema20']);
  await waitFor(() => expect(ids(result.current.data)).toEqual(['ema20', 'rsi14']));
  expect(get).toHaveBeenLastCalledWith('NVDA', '1Y', ['ema20', 'rsi14'], expect.any(AbortSignal));
});

it('drops the lines of the last range while a new range loads', async () => {
  const { result, rerender } = setup({ range: '1Y', ids: ['ema20'] });
  await waitFor(() => expect(result.current.data?.range).toBe('1Y'));

  rerender({ range: '1M', ids: ['ema20'] });
  expect(result.current.data).toBeUndefined();
  await waitFor(() => expect(result.current.data?.range).toBe('1M'));
});

it.each([
  { name: 'for 1H', props: { range: '1H', ids: ['ema20'] } },
  { name: 'with no ids', props: { range: '1Y', ids: [] } },
] satisfies { name: string; props: Props }[])('asks for nothing $name', async ({ props }) => {
  get.mockClear();
  const { result } = setup(props);
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(get).not.toHaveBeenCalled();
  expect(result.current.data).toBeUndefined();
});

it('keeps 1D lines at the times of the regular session only', async () => {
  const at = (hour: number, minute: number) => Date.UTC(2026, 11, 11, hour, minute) / 1000;
  get.mockImplementationOnce(async (_, range) => ({
    ...makeIndicators(range, ['vwap']),
    indicators: [
      {
        id: 'vwap',
        placement: 'overlay',
        levels: [],
        zone: null,
        lines: [
          { name: 'vwap', points: [at(14, 25), at(14, 30)].map((time) => ({ time, value: 1 })) },
        ],
      },
    ],
  }));
  const { result } = setup({ range: '1D', ids: ['vwap'] });
  await waitFor(() => expect(result.current.data?.range).toBe('1D'));
  expect(result.current.data?.indicators[0].lines[0].points).toEqual([
    { time: at(14, 30), value: 1 },
  ]);
});
