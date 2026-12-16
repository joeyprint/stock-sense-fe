import { makeCandles, makeIndicators, makeStockDetails } from '@/test/stocks';
import { apiFetch } from './client';
import { getCandles, getIndicators, getStock, searchStocks } from './stocks';

jest.mock('./client', () => ({ apiFetch: jest.fn() }));

it.each([
  { name: 'a ticker', query: 'nv', path: '/stocks/search?query=nv' },
  { name: 'spaces and symbols', query: 'AT&T inc', path: '/stocks/search?query=AT%26T+inc' },
])('searchStocks sends $name safely in the URL', async ({ query, path }) => {
  const page = { items: [], page: 1, pageSize: 10, total: 0, totalPages: 0 };
  jest.mocked(apiFetch).mockResolvedValue(page);
  const { signal } = new AbortController();
  await expect(searchStocks(query, signal)).resolves.toBe(page);
  expect(apiFetch).toHaveBeenCalledWith(path, { signal });
});

it('getStock asks for one ticker', async () => {
  const stock = makeStockDetails('BRK.B');
  jest.mocked(apiFetch).mockResolvedValue(stock);
  const { signal } = new AbortController();
  await expect(getStock('BRK.B', signal)).resolves.toBe(stock);
  expect(apiFetch).toHaveBeenCalledWith('/stocks/BRK.B', { signal });
});

it('getCandles asks for one range of one ticker', async () => {
  const candles = makeCandles('YTD');
  jest.mocked(apiFetch).mockResolvedValue(candles);
  const { signal } = new AbortController();
  await expect(getCandles('NVDA', 'YTD', signal)).resolves.toBe(candles);
  expect(apiFetch).toHaveBeenCalledWith('/stocks/NVDA/candles?range=YTD', { signal });
});

it('getIndicators asks for the ids in order, comma-separated', async () => {
  const indicators = makeIndicators('1Y', ['ema20', 'rsi14']);
  jest.mocked(apiFetch).mockResolvedValue(indicators);
  const { signal } = new AbortController();
  await expect(getIndicators('BRK.B', '1Y', ['ema20', 'rsi14'], signal)).resolves.toBe(indicators);
  expect(apiFetch).toHaveBeenCalledWith(
    '/stocks/BRK.B/indicators?range=1Y&indicators=ema20%2Crsi14',
    {
      signal,
    },
  );
});
