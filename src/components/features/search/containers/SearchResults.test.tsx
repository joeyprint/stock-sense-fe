import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { searchStocks } from '@/lib/api/stocks';
import { removeFromWatchlist } from '@/lib/api/watchlist';
import { renderWithQuery } from '@/test/renderWithQuery';
import { makeSearchPage, makeStock } from '@/test/stocks';
import { StockSearchField } from '../components/StockSearchField';
import { SearchResults } from './SearchResults';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/stocks', () => ({
  ...jest.requireActual('@/lib/api/stocks'),
  searchStocks: jest.fn(),
}));
jest.mock('@/lib/api/watchlist', () => ({ removeFromWatchlist: jest.fn() }));
const search = jest.mocked(searchStocks);

function Harness({ onOpen }: { onOpen?: () => void }) {
  const [query, setQuery] = useState('');
  return (
    <>
      <StockSearchField value={query} onValueChange={setQuery} />
      <SearchResults query={query} onQueryChange={setQuery} onOpen={onOpen} />
    </>
  );
}
const box = () => screen.getByRole('searchbox', { name: 'ค้นหาหุ้น' });

beforeEach(() => {
  window.localStorage.clear();
  search.mockReset().mockResolvedValue(makeSearchPage([makeStock('NVDA'), makeStock('NVO')]));
});

it('lists results that link to the stock, and remembers the one opened', async () => {
  const user = userEvent.setup();
  const onOpen = jest.fn();
  renderWithQuery(<Harness onOpen={onOpen} />);
  expect(screen.getByRole('heading', { name: 'ค้นหาหุ้นหรือ ETF' })).toBeInTheDocument();

  await user.type(box(), 'nv');
  expect(screen.getByRole('status', { name: 'กำลังค้นหา' })).toBeInTheDocument();
  const link = await screen.findByRole('link', { name: /^NVDA/ });
  expect(link).toHaveAttribute('href', '/stocks/NVDA');
  await user.click(link);
  expect(onOpen).toHaveBeenCalledTimes(1);

  await user.clear(box());
  await user.click(screen.getByRole('button', { name: 'NVDA' }));
  expect(box()).toHaveValue('NVDA');
});

it('says so when nothing matches', async () => {
  search.mockResolvedValue(makeSearchPage([]));
  renderWithQuery(<Harness />);
  await userEvent.type(box(), 'zzzz');
  expect(await screen.findByRole('heading', { name: 'ไม่พบ “zzzz”' })).toBeInTheDocument();
});

it('offers to try again when the search fails', async () => {
  search.mockRejectedValueOnce(new Error('down'));
  renderWithQuery(<Harness />);
  await userEvent.type(box(), 'nv');
  await userEvent.click(await screen.findByRole('button', { name: 'ลองใหม่' }));
  expect(await screen.findByRole('link', { name: /^NVDA/ })).toBeInTheDocument();
});

it('takes a stock off the Watchlist from its star', async () => {
  search.mockResolvedValue(makeSearchPage([makeStock('NVDA', { inWatchlist: true })]));
  renderWithQuery(<Harness />);
  await userEvent.type(box(), 'nv');
  const star = await screen.findByRole('button', { name: 'นำ NVDA ออกจาก Watchlist' });
  expect(star).toHaveAttribute('aria-pressed', 'true');
  await userEvent.click(star);
  expect(removeFromWatchlist).toHaveBeenCalledWith('NVDA');
});
