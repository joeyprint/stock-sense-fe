import { apiFetch } from './client';
import { addToWatchlist, getWatchlist, removeFromWatchlist, saveWatchlistOrder } from './watchlist';

jest.mock('./client', () => ({ apiFetch: jest.fn() }));

it('getWatchlist asks for one page', async () => {
  const page = { items: [], page: 2 };
  const { signal } = new AbortController();
  jest.mocked(apiFetch).mockResolvedValue(page);
  await expect(getWatchlist(2, signal)).resolves.toBe(page);
  expect(apiFetch).toHaveBeenCalledWith('/watchlist?page=2', { signal });
});

it('addToWatchlist posts the symbol', async () => {
  const item = { symbol: 'NVDA' };
  jest.mocked(apiFetch).mockResolvedValue(item);
  await expect(addToWatchlist('NVDA')).resolves.toBe(item);
  expect(apiFetch).toHaveBeenCalledWith('/watchlist', {
    method: 'POST',
    body: { symbol: 'NVDA' },
  });
});

it('saveWatchlistOrder sends every symbol in order', async () => {
  jest.mocked(apiFetch).mockResolvedValue(undefined);
  await saveWatchlistOrder(['SPY', 'NVDA']);
  expect(apiFetch).toHaveBeenCalledWith('/watchlist/order', {
    method: 'PATCH',
    body: { symbols: ['SPY', 'NVDA'] },
  });
});

it('removeFromWatchlist deletes by symbol', async () => {
  jest.mocked(apiFetch).mockResolvedValue(undefined);
  await removeFromWatchlist('BRK.B');
  expect(apiFetch).toHaveBeenCalledWith('/watchlist/BRK.B', { method: 'DELETE' });
});
