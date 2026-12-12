import { apiFetch } from './client';
import { addToWatchlist, removeFromWatchlist } from './watchlist';

jest.mock('./client', () => ({ apiFetch: jest.fn() }));

it('addToWatchlist posts the symbol', async () => {
  const item = { symbol: 'NVDA' };
  jest.mocked(apiFetch).mockResolvedValue(item);
  await expect(addToWatchlist('NVDA')).resolves.toBe(item);
  expect(apiFetch).toHaveBeenCalledWith('/watchlist', {
    method: 'POST',
    body: { symbol: 'NVDA' },
  });
});

it('removeFromWatchlist deletes by symbol', async () => {
  jest.mocked(apiFetch).mockResolvedValue(undefined);
  await removeFromWatchlist('BRK.B');
  expect(apiFetch).toHaveBeenCalledWith('/watchlist/BRK.B', { method: 'DELETE' });
});
