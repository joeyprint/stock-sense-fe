import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApiError } from '@/lib/api/client';
import { getStock } from '@/lib/api/stocks';
import { addToWatchlist } from '@/lib/api/watchlist';
import { STOCKS_SEARCH_KEY } from '@/hooks/queries/useStocksSearch';
import { makeTestQueryClient, renderWithQuery } from '@/test/renderWithQuery';
import { makeSearchPage, makeStock, makeStockDetails } from '@/test/stocks';
import { StockDetails } from './StockDetails';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/stocks', () => ({ getStock: jest.fn() }));
jest.mock('@/lib/api/watchlist', () => ({ addToWatchlist: jest.fn() }));
const get = jest.mocked(getStock);

beforeEach(() => get.mockReset());

it('shows the price, its change, how old it is and the market status', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  expect(screen.getByRole('status')).toHaveTextContent('กำลังโหลดข้อมูล NVDA');

  expect(await screen.findByText('$128.29')).toBeInTheDocument();
  expect(screen.getByText('NASDAQ · NVDA Corporation')).toBeInTheDocument();
  expect(screen.getByText('ขึ้น 0.76 ดอลลาร์ (0.59 เปอร์เซ็นต์)')).toBeInTheDocument();
  expect(screen.getByText('ราคาเมื่อ 12 ธ.ค. 07:59 น.')).toBeInTheDocument();
  expect(screen.getByText('ตลาดปิด')).toBeInTheDocument();
  expect(screen.queryByText('ล่าช้า 15 นาที')).not.toBeInTheDocument();
});

it('names the company while loading when search already showed it', () => {
  get.mockReturnValue(new Promise(() => {}));
  const queryClient = makeTestQueryClient();
  queryClient.setQueryData(
    [...STOCKS_SEARCH_KEY, 'nv'],
    makeSearchPage([makeStock('NVDL'), makeStock('NVDA')]),
  );
  renderWithQuery(<StockDetails symbol="NVDA" />, queryClient);
  expect(screen.getByText('NASDAQ · NVDA Inc.')).toBeInTheDocument();
});

it('marks a delayed price while the market is open', async () => {
  const stock = makeStockDetails('NVDA');
  get.mockResolvedValue({
    ...stock,
    market: { ...stock.market!, isOpen: true },
    source: { ...stock.source, delayed: true },
  });
  renderWithQuery(<StockDetails symbol="NVDA" />);
  expect(await screen.findByText('ตลาดเปิด')).toBeInTheDocument();
  expect(screen.getByText('ล่าช้า 15 นาที')).toBeInTheDocument();
});

it('still works when the provider has no price, change or market clock', async () => {
  const changes = makeStockDetails('NEW').changes.map((change) => ({
    ...change,
    amount: null,
    percent: null,
  }));
  get.mockResolvedValue(makeStockDetails('NEW', { price: null, market: null, changes }));
  renderWithQuery(<StockDetails symbol="NEW" />);
  expect(await screen.findByText('ยังไม่มีราคา')).toBeInTheDocument();
  expect(screen.getByText('—')).toBeInTheDocument();
  expect(screen.queryByText(/เปอร์เซ็นต์/)).not.toBeInTheDocument();
});

it('fills the star at once when tapped', async () => {
  const user = userEvent.setup();
  get.mockResolvedValue(makeStockDetails('NVDA'));
  jest.mocked(addToWatchlist).mockReturnValue(new Promise(() => {}));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('button', { name: 'เพิ่ม NVDA เข้า Watchlist' }));
  expect(screen.getByRole('button', { name: 'นำ NVDA ออกจาก Watchlist' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(addToWatchlist).toHaveBeenCalledWith('NVDA');
});

it.each([
  { name: 'an unknown ticker', symbol: 'ZZZZ', status: 404, code: 'RESOURCE_NOT_FOUND' as const },
  {
    name: 'something that is no ticker',
    symbol: 'N1',
    status: 400,
    code: 'INVALID_PARAMETER' as const,
  },
])('offers a search for $name', async ({ symbol, status, code }) => {
  get.mockRejectedValue(new ApiError(status, code, 'x'));
  renderWithQuery(<StockDetails symbol={symbol} />);
  expect(await screen.findByRole('heading', { name: `ไม่พบหุ้น “${symbol}”` })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ค้นหาหุ้น' })).toHaveAttribute('href', '/search');
  expect(screen.queryByRole('button', { name: 'ลองใหม่' })).not.toBeInTheDocument();
});

it('can try again after a failure', async () => {
  const user = userEvent.setup();
  get.mockRejectedValueOnce(new ApiError(0, 'NETWORK_ERROR', 'x'));
  get.mockResolvedValue(makeStockDetails('NVDA'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('button', { name: 'ลองใหม่' }));
  await waitFor(() => expect(screen.getByText('$128.29')).toBeInTheDocument());
});
