import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast, Toaster } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import { getWatchlist, removeFromWatchlist } from '@/lib/api/watchlist';
import { renderWithQuery } from '@/test/renderWithQuery';
import { makeWatchlistItem, makeWatchlistPage } from '@/test/stocks';
import { Watchlist } from './Watchlist';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/watchlist', () => ({
  getWatchlist: jest.fn(),
  removeFromWatchlist: jest.fn(),
}));
const get = jest.mocked(getWatchlist);
const remove = jest.mocked(removeFromWatchlist);

const NVDA = makeWatchlistItem('NVDA');
const WBA = makeWatchlistItem('WBA', { name: 'Walgreens', active: false, quote: null });

async function setup(items = [NVDA, WBA]) {
  get.mockReset().mockResolvedValue(makeWatchlistPage(items));
  remove.mockReset().mockResolvedValue(undefined);
  renderWithQuery(
    <>
      <Watchlist />
      <Toaster />
    </>,
  );
  await screen.findByText('WBA');
  return userEvent.setup();
}
const trash = () => screen.getByRole('button', { name: 'ลบ WBA ออกจาก Watchlist' });
/** Another message takes the toast's place, so its undo is gone. */
const endToast = () => act(async () => toast('อย่างอื่น'));
// Toasts outlive a test: they are kept outside React.
afterEach(endToast);

it('says how many stocks stopped trading, and opens a sheet instead of a page', async () => {
  const user = await setup();
  expect(screen.getByRole('note')).toHaveTextContent('มี 1 หุ้นใน Watchlist ที่หยุดซื้อขายแล้ว');
  await user.click(screen.getByRole('button', { name: 'Walgreens หยุดซื้อขาย' }));
  const sheet = screen.getByRole('dialog', { name: 'WBA หยุดซื้อขายแล้ว' });
  await user.click(within(sheet).getByRole('button', { name: 'ลบ WBA ออกจาก Watchlist' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.queryByText('WBA')).not.toBeInTheDocument();
  expect(screen.queryByRole('note')).not.toBeInTheDocument();
});

it('puts the stock back on undo without telling the server', async () => {
  const user = await setup();
  await user.click(trash());
  expect(screen.queryByText('WBA')).not.toBeInTheDocument();
  await user.click(await screen.findByRole('button', { name: 'เลิกทำ' }));
  expect(screen.getByText('WBA')).toBeInTheDocument();
  await endToast();
  expect(remove).not.toHaveBeenCalled();
});

it('removes the stock on the server once the toast is gone, then reloads the list', async () => {
  const user = await setup();
  await user.click(trash());
  expect(remove).not.toHaveBeenCalled();
  get.mockResolvedValue(makeWatchlistPage([NVDA]));
  await endToast();
  expect(remove).toHaveBeenCalledWith('WBA');
  await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
  expect(screen.queryByText('WBA')).not.toBeInTheDocument();
});

it('shows the stock again when the server fails', async () => {
  const user = await setup();
  remove.mockRejectedValue(new ApiError(500, 'INTERNAL_ERROR', 'x'));
  await user.click(trash());
  await endToast();
  expect(await screen.findByText('WBA')).toBeInTheDocument();
  expect(await screen.findByText('ลบ WBA ไม่สำเร็จ ลองใหม่อีกครั้ง')).toBeInTheDocument();
});

it('shows the empty screen while the only stock waits to be removed', async () => {
  const user = await setup([WBA]);
  await user.click(trash());
  expect(screen.getByRole('heading', { name: 'Watchlist ยังว่างอยู่' })).toBeInTheDocument();
});

it('removes a stock that still trades the same way, and tells its row apart', async () => {
  const user = await setup();
  await user.click(screen.getByRole('button', { name: 'ลบ NVDA ออกจาก Watchlist' }));
  expect(screen.queryByText('NVDA')).not.toBeInTheDocument();
  expect(screen.getByText('WBA')).toBeInTheDocument();
  await endToast();
  expect(remove).toHaveBeenCalledWith('NVDA');
});

it('shows every stock the server failed to remove, not only the last one', async () => {
  const user = await setup();
  remove.mockRejectedValue(new ApiError(500, 'INTERNAL_ERROR', 'x'));
  await user.click(screen.getByRole('button', { name: 'ลบ NVDA ออกจาก Watchlist' }));
  await user.click(trash());
  await endToast();
  expect(await screen.findByText('NVDA')).toBeInTheDocument();
  expect(await screen.findByText('WBA')).toBeInTheDocument();
});

it('shows a removed stock again once it is added back', async () => {
  const user = await setup();
  await user.click(screen.getByRole('button', { name: 'ลบ NVDA ออกจาก Watchlist' }));
  get.mockResolvedValue(makeWatchlistPage([WBA, { ...NVDA, addedAt: '2026-12-13T04:00:00Z' }]));
  await endToast();
  expect(await screen.findByText('NVDA')).toBeInTheDocument();
});
