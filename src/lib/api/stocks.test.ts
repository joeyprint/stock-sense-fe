import { makeStockDetails } from '@/test/stocks';
import { apiFetch } from './client';
import { getStock, searchStocks } from './stocks';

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
