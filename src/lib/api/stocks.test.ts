import { apiFetch } from './client';
import { searchStocks } from './stocks';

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
