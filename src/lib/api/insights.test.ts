import { apiFetch } from './client';
import { getInsights, getStockInsight } from './insights';

jest.mock('./client', () => ({ apiFetch: jest.fn() }));

it('getStockInsight asks for one ticker and passes on a null insight', async () => {
  jest.mocked(apiFetch).mockResolvedValue(null);
  const { signal } = new AbortController();
  await expect(getStockInsight('BRK.B', signal)).resolves.toBeNull();
  expect(apiFetch).toHaveBeenCalledWith('/stocks/BRK.B/insight', { signal });
});

it('getInsights asks for one page', async () => {
  const page = { items: [], page: 2, pageSize: 10, total: 12, totalPages: 2 };
  jest.mocked(apiFetch).mockResolvedValue(page);
  const { signal } = new AbortController();
  await expect(getInsights(2, signal)).resolves.toBe(page);
  expect(apiFetch).toHaveBeenCalledWith('/insights?page=2', { signal });
});
